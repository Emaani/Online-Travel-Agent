import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Plane, Sparkles, CheckCircle2, Map, Globe, ArrowRight, User, X, Calendar, ExternalLink, Mail, Phone, Clock, Briefcase, MessageSquare } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { ChatMessage, TravelPackage, CustomItinerary, FlightOption, SuggestedAction, FlightSearchResults } from '../types';

interface ChatInterfaceProps {
  onSelectPackage: (pkg: TravelPackage) => void;
  initialInput?: string;
}

// -- Sub-Component: Flight Search Card with Date Inputs --
const FlightSearchCard = ({ 
  results, 
  onSearchUpdate, 
  onViewDetail 
}: { 
  results: FlightSearchResults, 
  onSearchUpdate: (origin: string, dest: string, date: string, returnDate?: string) => void,
  onViewDetail: (flight: FlightOption) => void
}) => {
  const [deptDate, setDeptDate] = useState(results.date || '');
  const [retDate, setRetDate] = useState('');
  
  // Update local state if the results prop changes (e.g. AI returns new date)
  useEffect(() => {
     if (results.date) setDeptDate(results.date);
  }, [results.date]);

  const handleUpdate = () => {
     if (deptDate) {
        onSearchUpdate(results.origin, results.destination, deptDate, retDate);
     }
  };

  return (
    <div className="mt-3 bg-white border border-stone-100 rounded-xl overflow-hidden shadow-lg w-full max-w-md animate-fadeIn">
        {/* Header / Route Info */}
        <div className="bg-jackal-900 px-4 py-3 text-white">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                    <Plane className="w-4 h-4 mr-2" />
                    <span className="font-serif font-bold text-sm tracking-wide">
                        {results.origin} <span className="text-luxury-gold mx-1">→</span> {results.destination}
                    </span>
                </div>
            </div>
            
            {/* Dynamic Date Inputs */}
            <div className="grid grid-cols-2 gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                <div>
                    <label className="block text-[10px] uppercase text-jackal-200 font-bold mb-1">Departure</label>
                    <input 
                        type="date" 
                        value={deptDate}
                        onChange={(e) => setDeptDate(e.target.value)}
                        className="w-full bg-jackal-800/50 border border-jackal-600 rounded px-2 py-1.5 text-xs text-white placeholder-jackal-400 focus:outline-none focus:border-luxury-gold transition-colors"
                        min={new Date().toISOString().split('T')[0]}
                    />
                </div>
                <div>
                    <label className="block text-[10px] uppercase text-jackal-200 font-bold mb-1">Return (Optional)</label>
                    <input 
                        type="date" 
                        value={retDate}
                        onChange={(e) => setRetDate(e.target.value)}
                        className="w-full bg-jackal-800/50 border border-jackal-600 rounded px-2 py-1.5 text-xs text-white placeholder-jackal-400 focus:outline-none focus:border-luxury-gold transition-colors"
                        min={deptDate || new Date().toISOString().split('T')[0]}
                    />
                </div>
            </div>
            
            {/* Search/Update Button */}
            <button 
                onClick={handleUpdate}
                disabled={!deptDate}
                className="w-full mt-3 bg-luxury-gold hover:bg-white hover:text-jackal-900 text-jackal-900 text-xs font-bold uppercase tracking-widest py-2 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {results.date ? 'Update Search Dates' : 'Confirm Date & Search'}
            </button>
        </div>

        {/* Results List */}
        <div className="divide-y divide-stone-50 max-h-64 overflow-y-auto">
            {results.options.length > 0 ? results.options.map((flight, idx) => (
                <div key={idx} onClick={() => onViewDetail(flight)} className="p-4 hover:bg-stone-50 transition-colors flex justify-between items-center group cursor-pointer">
                    <div>
                        <div className="font-bold text-jackal-900 text-sm">{flight.airline}</div>
                        <div className="text-xs text-jackal-500 mt-1 flex items-center font-mono">
                            <span className="bg-stone-100 px-1 rounded">{flight.fromCode}</span>
                            <ArrowRight className="w-3 h-3 mx-1 text-luxury-gold" />
                            <span className="bg-stone-100 px-1 rounded">{flight.toCode}</span>
                        </div>
                         {flight.departureTime && (
                           <div className="text-[10px] text-jackal-400 mt-1 uppercase tracking-wider">Departs {flight.departureTime}</div>
                        )}
                    </div>
                    <div className="text-right">
                        <div className="font-serif font-bold text-jackal-900">{flight.price}</div>
                        <span className="text-[10px] text-luxury-gold uppercase tracking-widest group-hover:underline">Select</span>
                    </div>
                </div>
            )) : (
                <div className="p-8 text-center text-stone-400 text-xs flex flex-col items-center">
                    <Calendar className="w-6 h-6 mb-2 opacity-50" />
                    <span>Please confirm your travel dates above to view live availability.</span>
                </div>
            )}
        </div>
    </div>
  );
};

// -- Main Chat Interface --
const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSelectPackage, initialInput }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: "Welcome to the Jackal Concierge. I specialize in designing bespoke East African journeys. Whether it's tracking Gorillas in Uganda or the Great Migration in Kenya, I'm here to craft your perfect itinerary.\n\nWhere would you like to start?",
      timestamp: new Date(),
      suggestedActions: [
         { label: "Plan a Safari", query: "I want to plan a safari in East Africa" },
         { label: "Gorilla Trekking Info", query: "Tell me about Gorilla Trekking in Uganda" },
         { label: "Check Flight Availability", query: "I need to check flights within East Africa" }
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Consulting flight database...');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [viewingFlight, setViewingFlight] = useState<FlightOption | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (initialInput) {
      handleSendMessage(initialInput);
    }
  }, [initialInput]);

  const handleSendMessage = async (textOverride?: string) => {
    const isManual = typeof textOverride === 'string';
    const textToSend = isManual ? textOverride : inputValue.trim();
    
    if (!textToSend) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!isManual) setInputValue('');
    setIsLoading(true);

    const lowerInput = textToSend.toLowerCase();
    if (lowerInput.includes('flight') || lowerInput.includes('fly')) setLoadingText('Searching regional availability...');
    else if (lowerInput.includes('book') || lowerInput.includes('quote')) setLoadingText('Preparing your exclusive quote...');
    else if (lowerInput.includes('where') || lowerInput.includes('map')) setLoadingText('Locating on map...');
    else setLoadingText('Designing your journey...');

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const response = await geminiService.sendMessage(history, textToSend);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.text,
        timestamp: new Date(),
        recommendedPackages: response.recommendedPackages,
        groundingLinks: response.groundingLinks,
        customItinerary: response.customItinerary,
        flightResults: response.flightResults,
        leadCaptured: response.leadCaptured,
        mapResults: response.mapResults,
        suggestedActions: response.suggestedActions
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookCustom = (custom: CustomItinerary) => {
    const customPkg: TravelPackage = {
      id: `custom_${Date.now()}`,
      title: custom.title,
      description: custom.description,
      price: custom.price,
      currency: 'USD',
      duration: custom.duration,
      location: 'Custom Itinerary',
      category: 'Luxury' as any,
      provider: 'JackalAdventures',
      rating: 5.0,
      reviews: 0,
      imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      inclusions: custom.modifications
    };
    onSelectPackage(customPkg);
  };

  const handleQuickFlightSearch = () => {
    if (!selectedDate) return;
    const dateObj = new Date(selectedDate);
    const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    handleSendMessage(`Find flights from Entebbe to Bwindi on ${formattedDate}`);
    setShowDatePicker(false);
    setSelectedDate('');
  };

  const handleFlightCardSearch = (origin: string, dest: string, date: string, returnDate?: string) => {
    let query = `Find flights from ${origin} to ${dest} departing on ${date}`;
    if (returnDate) {
      query += ` and returning on ${returnDate}`;
    }
    handleSendMessage(query);
  };

  return (
    <div className="flex flex-col h-[600px] bg-white w-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white scrollbar-hide">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`flex flex-col w-full ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`px-5 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-jackal-900 text-white rounded-2xl rounded-tr-none' 
                    : 'bg-jackal-50 text-jackal-900 rounded-2xl rounded-tl-none border border-jackal-100'
                }`}>
                  <div className="whitespace-pre-wrap font-light">{msg.content}</div>
                </div>

                {/* Lead Captured Card */}
                {msg.leadCaptured && (
                  <div className="mt-2 bg-green-50 border border-green-200 rounded-xl p-4 w-full max-w-md animate-fadeIn shadow-sm">
                      <div className="flex items-start">
                          <div className="bg-green-100 p-2 rounded-full mr-3 shrink-0">
                             <CheckCircle2 className="w-5 h-5 text-green-700" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-green-800 uppercase tracking-wide mb-1">Information Secured</h4>
                            <p className="text-sm text-green-800/80 leading-relaxed mb-2">
                               Thank you, <strong>{msg.leadCaptured.name}</strong>. We have successfully logged your interest in <strong>{msg.leadCaptured.interest}</strong>.
                            </p>
                            <div className="flex flex-col space-y-1 text-xs text-green-700 bg-green-100/50 p-2 rounded border border-green-200/50">
                               <div className="flex items-center">
                                  <Mail className="w-3 h-3 mr-2 opacity-70" /> 
                                  Quote will be sent to: <span className="font-semibold ml-1">{msg.leadCaptured.email}</span>
                               </div>
                               {msg.leadCaptured.phone && (
                                   <div className="flex items-center">
                                      <Phone className="w-3 h-3 mr-2 opacity-70" />
                                      Agent will SMS: <span className="font-semibold ml-1">{msg.leadCaptured.phone}</span>
                                   </div>
                               )}
                            </div>
                          </div>
                      </div>
                  </div>
                )}
                
                {/* Map Results Card */}
                {msg.mapResults && msg.mapResults.length > 0 && (
                  <div className="mt-3 bg-white border border-stone-200 rounded-xl overflow-hidden shadow-md w-full max-w-sm animate-fadeIn">
                     <div className="bg-stone-50 px-4 py-2 border-b border-stone-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-600 uppercase tracking-wide flex items-center">
                            <Map className="w-3 h-3 mr-2" /> Location Verified
                        </span>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Google_Maps_icon_%282020%29.svg/1200px-Google_Maps_icon_%282020%29.svg.png" alt="Google Maps" className="w-4 h-4" />
                     </div>
                     <div className="p-4">
                        {msg.mapResults.map((result, idx) => (
                            <div key={idx} className="mb-3 last:mb-0">
                                <h4 className="font-serif font-bold text-jackal-900 mb-2 text-sm">{result.title}</h4>
                                <a 
                                    href={result.mapLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block w-full group relative rounded-lg overflow-hidden"
                                >
                                    <div className="relative h-32 w-full bg-stone-200">
                                        <img 
                                            src={result.imageUrl || "https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
                                            alt={result.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            onError={(e) => {
                                                e.currentTarget.src = "https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                                                e.currentTarget.onerror = null;
                                            }}
                                        />
                                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                                            <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-jackal-900 shadow-sm flex items-center">
                                                <ExternalLink className="w-3 h-3 mr-1" /> Open Map
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        ))}
                     </div>
                  </div>
                )}

                {/* Recommended Packages Card */}
                {msg.recommendedPackages && msg.recommendedPackages.length > 0 && (
                    <div className="mt-4 grid gap-3 w-full max-w-md animate-fadeIn">
                        {msg.recommendedPackages.map((pkg) => (
                            <div key={pkg.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col sm:flex-row cursor-pointer group hover:border-luxury-gold transition-colors" onClick={() => onSelectPackage(pkg)}>
                                <div className="sm:w-32 h-32 relative bg-stone-200 shrink-0">
                                    <img 
                                        src={pkg.imageUrl} 
                                        alt={pkg.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={(e) => {
                                            e.currentTarget.src = "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                                            e.currentTarget.onerror = null;
                                        }}
                                    />
                                </div>
                                <div className="p-3 flex flex-col justify-center grow">
                                    <h5 className="font-serif font-bold text-jackal-900 text-sm mb-1 group-hover:text-luxury-gold transition-colors line-clamp-1">{pkg.title}</h5>
                                    <p className="text-[11px] text-stone-500 line-clamp-2 mb-2 leading-relaxed">{pkg.description}</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <span className="text-xs font-bold text-jackal-600">${pkg.price.toLocaleString()}</span>
                                        <div className="text-[10px] uppercase tracking-wider font-bold text-luxury-gold flex items-center">
                                            View <ArrowRight className="w-3 h-3 ml-1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Luxury Flight Card with Date Picker */}
                {msg.flightResults && (
                   <FlightSearchCard 
                      results={msg.flightResults}
                      onSearchUpdate={handleFlightCardSearch}
                      onViewDetail={setViewingFlight}
                   />
                )}

                {/* Custom Itinerary Card */}
                {msg.customItinerary && (
                  <div className="mt-4 bg-white border border-luxury-gold/30 rounded-xl p-0 shadow-lg w-full max-w-md relative overflow-hidden group">
                    <div className="h-2 bg-gradient-to-r from-jackal-900 to-luxury-gold w-full"></div>
                    <div className="p-6">
                        <div className="flex items-center mb-4">
                            <div className="p-2 bg-jackal-900 rounded-lg mr-3">
                                <Sparkles className="w-4 h-4 text-luxury-gold" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-jackal-900 text-lg leading-none">{msg.customItinerary.title}</h4>
                                <span className="text-[10px] text-stone-500 uppercase tracking-widest">Bespoke Proposal</span>
                            </div>
                        </div>
                        
                        <p className="text-jackal-600 text-sm leading-relaxed mb-6 italic border-l-2 border-luxury-gold pl-4">
                            "{msg.customItinerary.description}"
                        </p>
                        
                        <div className="space-y-3 mb-6">
                            <h5 className="text-xs font-bold uppercase tracking-widest text-stone-400">Highlights</h5>
                            {msg.customItinerary.modifications.map((mod, idx) => (
                                <div key={idx} className="flex items-start bg-jackal-50 p-2 rounded">
                                <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-luxury-gold mt-0.5 shrink-0" /> 
                                <span className="text-xs text-jackal-800">{mod}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-stone-100 pt-4">
                            <div>
                                <div className="text-2xl font-serif font-bold text-jackal-900">${msg.customItinerary.price.toLocaleString()}</div>
                                <div className="text-[10px] text-jackal-400 uppercase tracking-widest">{msg.customItinerary.duration} Days All-Inclusive</div>
                            </div>
                            <button onClick={() => handleBookCustom(msg.customItinerary!)} className="bg-jackal-900 text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold transition-colors shadow-md transform active:scale-95 duration-200">
                                Review & Book
                            </button>
                        </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Suggested Action Chips */}
            {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="mt-3 ml-2 flex flex-wrap gap-2 max-w-[85%] animate-fadeIn">
                    {msg.suggestedActions.map((action, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSendMessage(action.query)}
                            className="bg-white border border-stone-200 hover:border-luxury-gold text-jackal-600 hover:text-luxury-gold px-3 py-1.5 rounded-full text-[11px] font-medium transition-all shadow-sm hover:shadow-md flex items-center"
                        >
                            <Sparkles className="w-3 h-3 mr-1.5 opacity-50" />
                            {action.label}
                        </button>
                    ))}
                </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-white px-4 py-2 flex items-center space-x-3">
              <Loader2 className="w-4 h-4 text-luxury-gold animate-spin" />
              <span className="text-xs text-jackal-400 font-medium tracking-wide uppercase">{loadingText}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-stone-100 relative">
        
        {/* Date Picker Popover */}
        {showDatePicker && (
           <div className="absolute bottom-full left-4 mb-3 bg-white p-5 shadow-xl border border-stone-200 rounded-xl z-20 w-72 animate-fadeIn ring-1 ring-black/5">
              <div className="flex justify-between items-center mb-4">
                 <div className="flex items-center text-jackal-900 font-serif font-bold text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-luxury-gold" />
                    Select Travel Date
                 </div>
                 <button onClick={() => setShowDatePicker(false)} className="hover:bg-stone-100 p-1 rounded-full transition-colors">
                    <X className="w-4 h-4 text-stone-400" />
                 </button>
              </div>
              <p className="text-xs text-stone-500 mb-4 leading-relaxed">
                 Check real-time flight availability for <strong>Entebbe (EBB)</strong> to <strong>Bwindi (KHX)</strong>.
              </p>
              <div className="mb-4">
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Departure Date</label>
                <input 
                    type="date" 
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none text-jackal-900 font-medium"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <button 
                onClick={handleQuickFlightSearch}
                disabled={!selectedDate}
                className="w-full bg-jackal-900 text-white py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                Search Flights
              </button>
           </div>
        )}

        {/* Quick Actions Bar */}
        {!showDatePicker && (
          <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide px-1">
             <button 
               onClick={() => setShowDatePicker(true)}
               className="group flex items-center bg-stone-50 hover:bg-white border border-stone-200 hover:border-luxury-gold/50 text-stone-600 hover:text-jackal-900 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wide transition-all shadow-sm"
             >
                <div className="w-5 h-5 rounded-full bg-stone-200 group-hover:bg-luxury-gold flex items-center justify-center mr-2 transition-colors">
                    <Plane className="w-3 h-3 text-stone-500 group-hover:text-white" />
                </div>
                Entebbe to Bwindi
             </button>
          </div>
        )}

        <div className="flex items-center space-x-2 bg-jackal-50 rounded-none px-4 py-3 focus-within:ring-1 focus-within:ring-luxury-gold transition-all border border-transparent focus-within:border-luxury-gold">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Describe your dream trip (e.g., '10 days in Kenya & Uganda')..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-jackal-900 placeholder-jackal-400 font-light"
            disabled={isLoading}
          />
          <button 
            onClick={() => handleSendMessage()} 
            disabled={!inputValue.trim() || isLoading}
            className={`p-2 transition-colors text-jackal-900 hover:text-luxury-gold disabled:opacity-30`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

        {/* Flight Detail Modal */}
        {viewingFlight && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
                    <button onClick={() => setViewingFlight(null)} className="absolute top-4 right-4 p-1 hover:bg-stone-100 rounded-full transition-colors z-10">
                        <X className="w-5 h-5 text-stone-500" />
                    </button>
                    <div className="bg-jackal-900 p-6 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5 transform rotate-12">
                             <Plane className="w-32 h-32" />
                        </div>
                        <div className="flex items-center space-x-3 mb-4 relative z-10">
                            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-md border border-white/10">
                                <Plane className="w-6 h-6 text-luxury-gold" />
                            </div>
                            <div>
                                <h3 className="text-lg font-serif font-bold tracking-wide">{viewingFlight.airline}</h3>
                                <p className="text-xs text-jackal-200 font-mono tracking-wider">{viewingFlight.flightNumber || 'Scheduled Flight'}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-end relative z-10">
                            <div className="text-3xl font-bold text-luxury-gold">{viewingFlight.price}</div>
                            <div className="text-xs font-medium uppercase tracking-widest bg-white/20 px-2 py-1 rounded backdrop-blur-sm">Economy Class</div>
                        </div>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="flex justify-between items-center relative py-2">
                            {/* Route Visual */}
                            <div className="text-center z-10 w-16">
                                <div className="text-2xl font-bold text-jackal-900">{viewingFlight.fromCode}</div>
                                <div className="text-[10px] text-stone-500 uppercase tracking-wide">Origin</div>
                            </div>
                            <div className="flex-1 px-4 flex flex-col items-center">
                                <div className="text-[10px] text-stone-400 mb-1 font-mono">{viewingFlight.duration}</div>
                                <div className="w-full h-[1px] bg-stone-300 relative">
                                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1.5 h-1.5 bg-stone-300 rounded-full"></div>
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1.5 h-1.5 bg-stone-300 rounded-full"></div>
                                    <Plane className="w-4 h-4 text-luxury-gold absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-90 bg-white p-0.5" />
                                </div>
                                <div className="text-[10px] text-green-600 font-bold mt-1 uppercase tracking-wide">Non-stop</div>
                            </div>
                            <div className="text-center z-10 w-16">
                                <div className="text-2xl font-bold text-jackal-900">{viewingFlight.toCode}</div>
                                <div className="text-[10px] text-stone-500 uppercase tracking-wide">Dest</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-stone-50 p-3 rounded-xl border border-stone-100 flex flex-col items-center text-center">
                                <div className="flex items-center text-stone-500 mb-1">
                                    <Clock className="w-3 h-3 mr-1.5" />
                                    <span className="text-[10px] uppercase font-bold tracking-wide">Departure</span>
                                </div>
                                <div className="text-sm font-bold text-jackal-900">{viewingFlight.departureTime || 'TBA'}</div>
                            </div>
                            <div className="bg-stone-50 p-3 rounded-xl border border-stone-100 flex flex-col items-center text-center">
                                <div className="flex items-center text-stone-500 mb-1">
                                    <Briefcase className="w-3 h-3 mr-1.5" />
                                    <span className="text-[10px] uppercase font-bold tracking-wide">Baggage</span>
                                </div>
                                <div className="text-sm font-bold text-jackal-900">20kg Check-in</div>
                            </div>
                        </div>

                        <button className="w-full bg-jackal-900 text-white py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-luxury-gold transition-colors shadow-lg transform active:scale-95 duration-200" onClick={() => {
                            setViewingFlight(null);
                            handleSendMessage(`I would like to book the ${viewingFlight.airline} flight ${viewingFlight.flightNumber || ''} from ${viewingFlight.fromCode} to ${viewingFlight.toCode}. Please proceed with the booking.`);
                        }}>
                            Proceed to Booking
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default ChatInterface;