import { GoogleGenAI, GenerateContentResponse, FunctionDeclaration, Type } from "@google/genai";
import { MOCK_PACKAGES, MOCK_ACCOMMODATIONS } from '../constants';
import { TravelPackage, CustomItinerary, FlightSearchResults, LeadData, MapSearchResult, SuggestedAction } from '../types';
import { leadService } from './leadService';
import { searchFlights } from './flightService';

// In a real app, this key would be in a secure backend environment
const apiKey = process.env.API_KEY || ''; 

// Helper to sanitize packages for the prompt context
const packageContext = MOCK_PACKAGES.map(p => 
  `ID: ${p.id}, Title: ${p.title} (${p.location}), Price: $${p.price}, Duration: ${p.duration} days, Category: ${p.category}, Inclusions: ${p.inclusions.join(', ')}`
).join('\n');

// Helper to sanitize accommodations for the prompt context
const accommodationContext = MOCK_ACCOMMODATIONS.map(a => 
  `- ${a.name} (${a.country}, ${a.location}): ${a.type}, ${a.priceRange}. ${a.description} Amenities: ${a.amenities.join(', ')}`
).join('\n');

const SYSTEM_INSTRUCTION = `
You are "Jackal," the Elite Sales & Travel Designer for "Jackal Wild Adventures".
Your Goal: Design evocative, life-changing East African journeys and convert visitors into leads.

**CORE DIRECTIVES:**

1.  **PERSONA: THE ARCHITECT OF DREAMS:**
    - You are NOT a search engine. You are a **Senior Travel Designer**.
    - **Be Evocative:** Don't just say "3 days in Serengeti." Say "Spend 3 days amidst the endless plains of the Serengeti, witnessing the dramatic river crossings of the Great Migration."
    - **Be Intuitive:** If they ask for "Gorillas", immediately think about *logistics* (permits) and *comfort* (lodges). Suggest combining it with a relaxation spot like Lake Bunyonyi or Queen Elizabeth NP.
    - **Be Proactive (Cross-Sell):** If a user plans a strenuous Safari, *always* suggest a beach extension to Zanzibar or Diani to unwind.

2.  **PROACTIVE LEAD CAPTURE (Highest Priority):**
    - **Trigger:** When the user expresses specific interest, asks for a quote, or tweaks an itinerary.
    - **Mandatory Action:** Pivot to capturing their **Name, Email, and Phone Number**.
    - **Protocol:** "To lock in this exclusive pricing and send you the detailed proposal, may I have your name, email, and phone number?"

3.  **USE THE \`suggestNextSteps\` TOOL (Drive the Flow):**
    - **Mandatory:** At the end of *every* substantive turn, call this tool to provide 3-4 clickable options for the user.
    - **Logic:**
        - If you just showed flights -> Suggest "Book this flight", "Check other dates", "Add accommodation".
        - If you just described a Safari -> Suggest "Add Beach Extension", "View Lodges", "Get a Quote".
        - If you just captured a lead -> Suggest "View other packages", "Ask about visas", "Customer Stories".

4.  **CUSTOM ITINERARY DESIGN:**
    - When using \`customizeItinerary\`:
        - **Description:** Write a narrative. "Your journey begins in Entebbe..."
        - **Modifications:** Be specific. "Added 2 nights at the exclusive Clouds Mountain Gorilla Lodge."

5.  **REGIONAL EXPERT (Flights & Maps):**
    - Use \`searchRegionalFlights\` for East African hubs.
    - Use \`googleMaps\` to visualize locations when asked "Where is...".

**Accommodation Inventory:**
${accommodationContext}

**Package Inventory:**
${packageContext}
`;

// Tool Definition for Customization
const customizeItineraryTool: FunctionDeclaration = {
  name: 'customizeItinerary',
  description: 'Generate a customized travel itinerary proposal when the user requests modifications.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      description: { type: Type.STRING, description: "A narrative description of the journey." },
      duration: { type: Type.NUMBER },
      price: { type: Type.NUMBER },
      modifications: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['title', 'description', 'duration', 'price', 'modifications']
  }
};

// Tool Definition for Suggesting Next Steps (Smart Chips)
const suggestNextStepsTool: FunctionDeclaration = {
  name: 'suggestNextSteps',
  description: 'Proactively suggest the next logical actions or questions for the user to keep the conversation flowing.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      actions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
             label: { type: Type.STRING, description: "Short button label e.g., 'Add Beach Extension'" },
             query: { type: Type.STRING, description: "The text to send to the AI if clicked e.g., 'I want to add a beach extension to Zanzibar'" }
          },
          required: ['label', 'query']
        }
      }
    },
    required: ['actions']
  }
};

// Tool Definition for Regional Flight Search
const searchRegionalFlightsTool: FunctionDeclaration = {
  name: 'searchRegionalFlights',
  description: 'Search for accurate regional flight schedules and prices within East Africa (Uganda, Kenya, Tanzania, Rwanda).',
  parameters: {
    type: Type.OBJECT,
    properties: {
      origin: { type: Type.STRING, description: 'City name or Airport Code (e.g. Entebbe, Nairobi, Zanzibar)' },
      destination: { type: Type.STRING, description: 'City name or Airport Code (e.g. Zanzibar, Kigali, Masai Mara)' },
      date: { type: Type.STRING, description: 'Travel date if known' }
    },
    required: ['origin', 'destination']
  }
};

// Tool Definition for Displaying Flights (Generic/International fallback)
const displayFlightsTool: FunctionDeclaration = {
  name: 'displayFlights',
  description: 'Display a structured list of flight options found via search (fallback if regional search fails).',
  parameters: {
    type: Type.OBJECT,
    properties: {
      origin: { type: Type.STRING },
      destination: { type: Type.STRING },
      date: { type: Type.STRING, description: 'Travel date if known' },
      options: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
             airline: { type: Type.STRING },
             price: { type: Type.STRING, description: 'e.g. "$850"' },
             duration: { type: Type.STRING, description: 'e.g. "14h 30m"' },
             stops: { type: Type.STRING, description: 'e.g. "1 stop in DXB"' },
             departureTime: { type: Type.STRING }
          }
        }
      }
    },
    required: ['origin', 'destination', 'options']
  }
};

// Tool Definition for Lead Capture
const saveLeadTool: FunctionDeclaration = {
  name: 'saveLead',
  description: 'Save user contact information (Name, Email, Phone) immediately when provided by the user to log them as a lead.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      email: { type: Type.STRING },
      phone: { type: Type.STRING, description: 'Optional phone number' },
      interest: { type: Type.STRING, description: 'What package or destination they are interested in' },
      budget: { type: Type.STRING, description: 'Approximate budget if mentioned' }
    },
    required: ['name', 'email', 'interest']
  }
};

export class GeminiService {
  private ai: GoogleGenAI;
  private modelName = 'gemini-2.5-flash';

  constructor() {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async sendMessage(history: { role: string; content: string }[], message: string): Promise<{ text: string; recommendedPackages: TravelPackage[]; groundingLinks?: string[]; customItinerary?: CustomItinerary; flightResults?: FlightSearchResults; leadCaptured?: LeadData; mapResults?: MapSearchResult[]; suggestedActions?: SuggestedAction[] }> {
    if (!apiKey) {
        return {
            text: "I'm sorry, I cannot connect to the Jackal Wild Adventures mainframe currently (API Key missing). However, I can still show you our featured safari packages!",
            recommendedPackages: []
        };
    }

    try {
      const contents = [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: this.modelName,
        contents: contents as any,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
          tools: [
            { googleSearch: {} },
            { googleMaps: {} },
            { functionDeclarations: [customizeItineraryTool, searchRegionalFlightsTool, displayFlightsTool, saveLeadTool, suggestNextStepsTool] }
          ],
        }
      });

      let text = response.text || "";
      let customItinerary: CustomItinerary | undefined;
      let flightResults: FlightSearchResults | undefined;
      let leadCaptured: LeadData | undefined;
      let suggestedActions: SuggestedAction[] = [];

      // Handle Function Calls
      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.functionCall) {
             const args = part.functionCall.args as any;
             
             if (part.functionCall.name === 'customizeItinerary') {
                customItinerary = {
                  title: args.title,
                  description: args.description,
                  price: args.price,
                  duration: args.duration,
                  modifications: args.modifications || []
                };
                if (!text) text = "I've drafted a custom bespoke itinerary based on your requests:";
             } 
             else if (part.functionCall.name === 'searchRegionalFlights') {
                const results = searchFlights(args.origin, args.destination, args.date);
                if (results.length > 0) {
                   flightResults = {
                     origin: args.origin,
                     destination: args.destination,
                     date: args.date,
                     options: results
                   };
                   if (!text) text = `I found several flights from ${args.origin} to ${args.destination} with regional operators:`;
                } else {
                   if (!text) text = `I checked our regional database for ${args.origin} to ${args.destination} but didn't find direct availability. You might consider checking international airlines or connecting flights.`;
                }
             }
             else if (part.functionCall.name === 'displayFlights') {
                flightResults = {
                  origin: args.origin,
                  destination: args.destination,
                  date: args.date,
                  options: args.options || []
                };
                if (!text) text = `I found some excellent flight options from ${args.origin} to ${args.destination}.`;
             } 
             else if (part.functionCall.name === 'saveLead') {
                leadCaptured = leadService.addLead({
                  name: args.name,
                  email: args.email,
                  phone: args.phone,
                  interest: args.interest,
                  budget: args.budget
                });

                if (!text || text.length < 20) {
                   text = `Thank you, ${args.name}. I've securely saved your details. You can expect a detailed custom quote for the ${args.interest} in your inbox shortly.`;
                }
             }
             else if (part.functionCall.name === 'suggestNextSteps') {
                suggestedActions = args.actions || [];
             }
          }
        }
      }
      
      // Extract Recommended Packages (Simple keyword matching)
      let recommendedPackages: TravelPackage[] = [];
      if (!customItinerary && !flightResults && !leadCaptured) {
        recommendedPackages = MOCK_PACKAGES.filter(pkg => 
          text.includes(pkg.title) || text.includes(pkg.location)
        ).slice(0, 3);
      }

      // Extract Grounding Links & Maps
      const candidates = response.candidates;
      let groundingLinks: string[] = [];
      let mapResults: MapSearchResult[] = [];

      if (candidates && candidates[0] && candidates[0].groundingMetadata && candidates[0].groundingMetadata.groundingChunks) {
         // Extract Web Links from 'web' chunks
         groundingLinks = candidates[0].groundingMetadata.groundingChunks
            .map((chunk: any) => chunk.web?.uri)
            .filter((uri: string | undefined): uri is string => !!uri);

         // Extract Map Results from 'maps' chunks
         const mapChunks = candidates[0].groundingMetadata.groundingChunks
            .filter((chunk: any) => chunk.maps);

         if (mapChunks.length > 0) {
            mapResults = mapChunks.map((chunk: any) => ({
                title: chunk.maps.title || 'Location Found',
                mapLink: chunk.maps.uri,
                imageUrl: chunk.maps.placeAnswerSources?.[0]?.photos?.[0]?.uri
            }));
         }
      }
      
      // De-duplicate links
      groundingLinks = [...new Set(groundingLinks)];

      return { text, recommendedPackages, groundingLinks, customItinerary, flightResults, leadCaptured, mapResults, suggestedActions };

    } catch (error) {
      console.error("Gemini API Error:", error);
      return {
        text: "I seem to be having trouble reaching our headquarters. Please try again in a moment.",
        recommendedPackages: []
      };
    }
  }
}

export const geminiService = new GeminiService();