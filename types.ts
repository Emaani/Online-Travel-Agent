export enum PackageCategory {
  SAFARI = 'Safari',
  BEACH = 'Beach',
  CULTURAL = 'Cultural',
  ADVENTURE = 'Adventure',
  LUXURY = 'Luxury'
}

export interface TravelPackage {
  id: string;
  title: string;
  provider: 'JackalAdventures' | 'Partner';
  description: string;
  price: number;
  currency: string;
  duration: number; // days
  location: string;
  category: PackageCategory;
  rating: number;
  reviews: number;
  imageUrl: string;
  gallery?: string[]; // Multiple images for the package
  inclusions: string[];
  isFeatured?: boolean;
  margin?: number; // Internal use
}

export interface Accommodation {
  id: string;
  name: string;
  location: string;
  country: string;
  type: string; // e.g., 'Luxury Lodge', 'Tented Camp', 'Hotel'
  priceRange: string; // e.g., 'High-End ($800+)', 'Mid-Range'
  description: string;
  amenities: string[];
}

export interface CustomItinerary {
  title: string;
  description: string;
  price: number;
  duration: number;
  modifications: string[];
}

export interface FlightOption {
  airline: string;
  price: string;
  duration: string;
  stops: string;
  departureTime?: string;
  fromCode?: string;
  toCode?: string;
  flightNumber?: string;
}

export interface FlightSearchResults {
  origin: string;
  destination: string;
  date?: string;
  options: FlightOption[];
}

export interface LeadData {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  interest: string;
  budget?: string;
  status: 'captured' | 'contacted' | 'converted';
  source: 'AI_CHAT' | 'WEB_FORM';
  timestamp: Date;
}

export interface MapSearchResult {
  title: string;
  imageUrl?: string;
  rating?: number;
  reviewCount?: number;
  mapLink: string;
}

export interface SuggestedAction {
  label: string;
  query: string; // The query to send back to the AI when clicked
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
  recommendedPackages?: TravelPackage[];
  groundingLinks?: string[];
  customItinerary?: CustomItinerary;
  flightResults?: FlightSearchResults;
  leadCaptured?: LeadData;
  mapResults?: MapSearchResult[];
  suggestedActions?: SuggestedAction[];
}

export interface UserPreferences {
  budgetRange: [number, number];
  travelDates: { start: string | null; end: string | null };
  interests: string[];
  adults: number;
  children: number;
}

export interface BookingDetails {
  packageId: string;
  travelerName: string;
  email: string;
  phone: string;
  date: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'paid';
}

export interface AnalyticsData {
  revenue: number;
  bookings: number;
  conversionRate: number;
  monthlyRevenue: { month: string; value: number }[];
  popularPackages: { name: string; bookings: number }[];
}