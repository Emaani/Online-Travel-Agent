import React, { useState } from 'react';
import Layout from './components/Layout';
import PackageList from './components/PackageList';
import PackageDetail from './components/PackageDetail';
import BookingFlow from './components/BookingFlow';
import AdminDashboard from './components/AdminDashboard';
import ChatInterface from './components/ChatInterface';
import { TravelPackage } from './types';
import { ArrowDown, MessageSquare } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [chatInitialInput, setChatInitialInput] = useState('');

  const handleSelectPackage = (pkg: TravelPackage) => {
    setSelectedPackage(pkg);
  };

  const handleStartBooking = (pkg: TravelPackage) => {
    setSelectedPackage(pkg);
    setIsBooking(true);
  };

  const handleCheckFlights = (pkg: TravelPackage) => {
    setSelectedPackage(null); // Close modal
    setActiveTab('home'); // Chat is on home
    setChatInitialInput(`Find flights to ${pkg.location} for the "${pkg.title}" trip.`);
    
    // Smooth scroll to chat
    setTimeout(() => {
       const chatEl = document.getElementById('chat-section');
       if (chatEl) {
         chatEl.scrollIntoView({ behavior: 'smooth' });
       }
    }, 100);
  };

  const handleViewMap = (pkg: TravelPackage) => {
    setSelectedPackage(null);
    setActiveTab('home');
    setChatInitialInput(`Where is ${pkg.location}? Show me on the map.`);

    setTimeout(() => {
       const chatEl = document.getElementById('chat-section');
       if (chatEl) {
         chatEl.scrollIntoView({ behavior: 'smooth' });
       }
    }, 100);
  };

  const handleBookingComplete = () => {
    setIsBooking(false);
    setSelectedPackage(null);
    setBookingComplete(true);
    setTimeout(() => setBookingComplete(false), 5000);
  };

  const renderContent = () => {
    if (isBooking && selectedPackage) {
      return (
        <BookingFlow 
          pkg={selectedPackage} 
          onCancel={() => setIsBooking(false)} 
          onComplete={handleBookingComplete} 
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'packages':
        return <PackageList onSelectPackage={handleSelectPackage} />;
      case 'home':
      default:
        return (
          <div className="pb-20">
            {/* Minimalist Hero Section */}
            <div className="relative h-[90vh] w-full bg-jackal-900 overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80"
                 alt="Elephants in Savannah"
                 className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 animate-subtleZoom"
               />
               <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-jackal-900/90" />
               
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
                  <span className="text-luxury-gold text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-6 animate-fadeIn">
                     East Africa's Premier Safari Specialist
                  </span>
                  <h1 className="text-5xl md:text-8xl font-serif font-medium text-white mb-8 tracking-tight drop-shadow-lg leading-tight animate-slideUp">
                     The Art of <br/> <span className="italic text-jackal-100">The Safari</span>
                  </h1>
                  <p className="text-lg text-jackal-200 font-light max-w-2xl mx-auto leading-relaxed mb-10 animate-slideUp delay-100">
                     Bespoke itineraries crafted for the discerning traveler. From the misty mountains of Bwindi to the endless plains of the Serengeti.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-5 animate-slideUp delay-200">
                    <button 
                      onClick={() => setActiveTab('packages')}
                      className="bg-luxury-gold text-white px-10 py-4 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-jackal-900 transition-all duration-300 min-w-[200px]"
                    >
                       View Collections
                    </button>
                    <button 
                      onClick={() => {
                         const chatEl = document.getElementById('chat-section');
                         chatEl?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="border border-white text-white px-10 py-4 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-jackal-900 transition-all duration-300 min-w-[200px]"
                    >
                       Consult Agent
                    </button>
                  </div>
               </div>

               <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                  <ArrowDown className="text-white/50 w-6 h-6" />
               </div>
            </div>

            {/* AI Concierge Section - Overlapping style */}
            <div id="chat-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
               <div className="glass-panel p-1 rounded-2xl shadow-2xl border border-white/20">
                 <div className="bg-white rounded-xl overflow-hidden flex flex-col md:flex-row">
                    <div className="md:w-1/3 bg-jackal-900 p-10 text-white flex flex-col justify-center relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-10 opacity-10">
                          <MessageSquare className="w-40 h-40" />
                       </div>
                       <h3 className="text-3xl font-serif font-medium mb-4 relative z-10">Jackal Concierge</h3>
                       <p className="text-jackal-300 font-light text-sm leading-relaxed mb-8 relative z-10">
                          Our AI Travel Specialist is available 24/7 to curate your itinerary, check real-time flight availability, and secure your permits.
                       </p>
                       <ul className="space-y-4 text-sm font-medium text-luxury-gold relative z-10">
                          <li className="flex items-center"><span className="w-1.5 h-1.5 bg-luxury-gold rounded-full mr-3"></span> Regional Flight Search</li>
                          <li className="flex items-center"><span className="w-1.5 h-1.5 bg-luxury-gold rounded-full mr-3"></span> Custom Itinerary Builder</li>
                          <li className="flex items-center"><span className="w-1.5 h-1.5 bg-luxury-gold rounded-full mr-3"></span> Instant Quote Generation</li>
                       </ul>
                    </div>
                    <div className="md:w-2/3">
                       <ChatInterface 
                          onSelectPackage={handleSelectPackage} 
                          initialInput={chatInitialInput}
                       />
                    </div>
                 </div>
               </div>
            </div>

            {/* Featured Section */}
            <div className="mt-0 pt-24 bg-jackal-50">
               <PackageList onSelectPackage={handleSelectPackage} />
            </div>
          </div>
        );
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {bookingComplete && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-jackal-900 text-luxury-gold px-8 py-4 shadow-2xl z-50 flex items-center border border-luxury-gold">
          <span className="font-serif font-bold tracking-wide">Request Received. We will be in touch.</span>
        </div>
      )}
      
      {renderContent()}

      {selectedPackage && !isBooking && (
        <PackageDetail 
          pkg={selectedPackage} 
          onClose={() => setSelectedPackage(null)} 
          onBook={handleStartBooking}
          onCheckFlights={handleCheckFlights}
          onViewMap={handleViewMap}
        />
      )}
    </Layout>
  );
}

export default App;