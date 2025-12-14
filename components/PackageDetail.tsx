import React, { useMemo } from 'react';
import { TravelPackage } from '../types';
import { X, CheckCircle, MapPin, Calendar, Users, ShieldCheck, Plane, MessageSquare, Map, ArrowRight, Camera } from 'lucide-react';
import { searchFlights } from '../services/flightService';

interface PackageDetailProps {
  pkg: TravelPackage;
  onClose: () => void;
  onBook: (pkg: TravelPackage) => void;
  onCheckFlights?: (pkg: TravelPackage) => void;
  onViewMap?: (pkg: TravelPackage) => void;
}

const getPackageAirport = (pkg: TravelPackage) => {
    const t = pkg.title.toLowerCase();
    const l = pkg.location.toLowerCase();
    
    if (t.includes('bwindi')) return 'BWINDI';
    if (t.includes('mara') || t.includes('migration')) return 'MASAI MARA';
    if (t.includes('serengeti')) return 'SERENGETI';
    if (t.includes('queen elizabeth')) return 'KASESE'; 
    if (t.includes('kilimanjaro')) return 'KILIMANJARO';
    if (l.includes('zanzibar')) return 'ZANZIBAR';
    if (l.includes('rwanda')) return 'KIGALI';
    if (l.includes('uganda')) return 'ENTEBBE';
    if (l.includes('kenya')) return 'NAIROBI';
    if (l.includes('tanzania')) return 'KILIMANJARO';
    return 'NAIROBI';
};

const PackageDetail: React.FC<PackageDetailProps> = ({ pkg, onClose, onBook, onCheckFlights, onViewMap }) => {
  
  const flightEstimates = useMemo(() => {
    const destination = getPackageAirport(pkg);
    const hubs = ['ENTEBBE', 'NAIROBI', 'KIGALI', 'KILIMANJARO', 'ARUSHA', 'ZANZIBAR'];
    
    return hubs
        .map(hub => {
            if (hub === destination) return null;
            // Don't show connections from very far/unlikely hubs if not in mock data
            // relying on searchFlights to return [] if no route
            const options = searchFlights(hub, destination);
            if (options.length > 0) {
                // Return the cheapest or first
                return { hub, option: options[0] };
            }
            return null;
        })
        .filter((item): item is { hub: string; option: any } => item !== null);
  }, [pkg]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row overflow-hidden">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-md transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left: Visuals */}
        <div className="md:w-1/2 relative bg-stone-200">
          <img 
            src={pkg.imageUrl} 
            alt={pkg.title} 
            className="w-full h-64 md:h-full object-cover"
            onError={(e) => {
              // Fallback to a neutral landscape
              e.currentTarget.src = "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
              e.currentTarget.onerror = null;
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
            <span className="bg-jackal-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase mb-3 inline-block">
              {pkg.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">{pkg.title}</h2>
            <div className="flex items-center justify-between">
                <div className="flex items-center text-stone-200 text-sm">
                   <MapPin className="w-4 h-4 mr-1" /> {pkg.location}
                </div>
                {onViewMap && (
                    <button 
                        onClick={() => onViewMap(pkg)}
                        className="flex items-center text-[10px] bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-full uppercase tracking-wider transition-colors font-bold"
                    >
                        <Map className="w-3 h-3 mr-1.5" /> View Map
                    </button>
                )}
            </div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="md:w-1/2 p-8 flex flex-col bg-white">
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
               <div>
                  <p className="text-sm text-stone-500 uppercase tracking-wide">Price per person</p>
                  <p className="text-3xl font-bold text-stone-900">${pkg.price.toLocaleString()}</p>
               </div>
               <div className="text-right">
                  <p className="text-sm text-stone-500 uppercase tracking-wide">Duration</p>
                  <p className="text-xl font-semibold text-stone-900">{pkg.duration} Days / {pkg.duration - 1} Nights</p>
               </div>
            </div>

            <div className="prose prose-stone mb-8">
              <h3 className="text-lg font-bold text-stone-900 mb-2">Experience Overview</h3>
              <p className="text-stone-600 leading-relaxed">{pkg.description}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-stone-900 mb-4">What's Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.inclusions.map((inc, i) => (
                  <div key={i} className="flex items-center text-sm text-stone-600 bg-stone-50 p-2 rounded-lg border border-stone-100 hover:border-luxury-gold/30 transition-colors">
                    <CheckCircle className="w-4 h-4 mr-2 text-luxury-gold flex-shrink-0" />
                    {inc}
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Section */}
            {pkg.gallery && pkg.gallery.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center">
                        <Camera className="w-4 h-4 mr-2 text-stone-400" />
                        Visual Journey
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                        {pkg.gallery.map((img, idx) => (
                            <div key={idx} className="relative h-24 rounded-lg overflow-hidden group">
                                <img 
                                    src={img} 
                                    alt={`Gallery ${idx + 1}`} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Regional Flight Estimator */}
            {flightEstimates.length > 0 && (
                <div className="mb-8 animate-fadeIn">
                    <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center">
                        <Plane className="w-4 h-4 mr-2 text-luxury-gold" /> 
                        Regional Connections
                    </h3>
                    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
                        {flightEstimates.map((est, idx) => (
                            <div key={idx} className="flex justify-between items-center p-3 border-b border-stone-100 last:border-0 hover:bg-stone-50 transition-colors">
                                <div>
                                    <div className="text-xs font-bold text-stone-400 uppercase tracking-wide mb-0.5">From {est.hub}</div>
                                    <div className="text-sm font-bold text-jackal-900 flex items-center">
                                        {est.option.airline} 
                                        <span className="mx-2 text-stone-300">|</span> 
                                        {est.option.duration}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-jackal-900">{est.option.price}</div>
                                    <div className="text-[10px] text-green-600 font-medium">Available</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] text-stone-400 mt-2 italic">
                        *Estimated one-way fares based on real-time averages. Book via Agent.
                    </p>
                </div>
            )}

            <div className="bg-jackal-50 rounded-xl p-4 border border-jackal-100 mb-8">
              <div className="flex items-start">
                 <ShieldCheck className="w-5 h-5 text-jackal-700 mr-3 mt-0.5" />
                 <div>
                    <h4 className="text-sm font-bold text-jackal-900">Jackal Promise</h4>
                    <p className="text-xs text-jackal-800 mt-1">
                      We offer free cancellation up to 30 days before departure and 24/7 on-safari support.
                    </p>
                 </div>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-6 mt-auto">
             <div className="grid grid-cols-5 gap-3 mb-3">
                <button 
                  onClick={() => onCheckFlights && onCheckFlights(pkg)}
                  className="col-span-2 bg-stone-100 text-stone-700 py-3.5 rounded-xl font-bold text-xs sm:text-sm hover:bg-stone-200 transition-colors flex items-center justify-center border border-stone-200"
                >
                  <Plane className="w-4 h-4 mr-2" />
                  Flights
                </button>
                <button 
                  onClick={() => onBook(pkg)}
                  className="col-span-3 bg-stone-900 text-white py-3.5 rounded-xl font-bold text-sm sm:text-lg hover:bg-jackal-500 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  Book Now
                </button>
             </div>
             {/* Secondary CTA for High Ticket Clients */}
             <button 
                onClick={() => {
                   onClose();
                   const chatEl = document.getElementById('chat-section');
                   if (chatEl) {
                     chatEl.scrollIntoView({ behavior: 'smooth' });
                   }
                }}
                className="w-full flex items-center justify-center text-jackal-600 font-medium text-sm hover:text-jackal-800 transition-colors py-2"
             >
                <MessageSquare className="w-4 h-4 mr-2" />
                Customize this itinerary with an Agent
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetail;