import React, { useState } from 'react';
import { MOCK_PACKAGES } from '../constants';
import { TravelPackage, PackageCategory } from '../types';
import { Clock, ArrowUpRight } from 'lucide-react';

interface PackageListProps {
  onSelectPackage: (pkg: TravelPackage) => void;
}

const PackageList: React.FC<PackageListProps> = ({ onSelectPackage }) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const filteredPackages = MOCK_PACKAGES.filter(pkg => {
    const matchesCategory = filterCategory === 'All' || pkg.category === filterCategory;
    return matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-luxury-gold text-xs font-bold uppercase tracking-[0.2em] mb-3 block">Selected Journeys</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-jackal-900">Curated Collections</h2>
        </div>
        
        {/* Minimalist Filters */}
        <div className="mt-8 md:mt-0">
           <div className="flex flex-wrap gap-2">
             <button 
                onClick={() => setFilterCategory('All')}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all ${filterCategory === 'All' ? 'bg-jackal-900 text-white' : 'bg-white text-jackal-900 hover:bg-jackal-100'}`}
             >
               All
             </button>
             {Object.values(PackageCategory).map(cat => (
               <button 
                  key={cat} 
                  onClick={() => setFilterCategory(cat)}
                  className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all ${filterCategory === cat ? 'bg-jackal-900 text-white' : 'bg-white text-jackal-900 hover:bg-jackal-100'}`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {filteredPackages.map((pkg) => (
          <div key={pkg.id} className="group cursor-pointer" onClick={() => onSelectPackage(pkg)}>
            {/* Image Container */}
            <div className="relative h-[400px] overflow-hidden bg-jackal-200 mb-6">
              <img 
                src={pkg.imageUrl} 
                alt={pkg.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                onError={(e) => {
                    // Fallback to a neutral landscape if main image fails
                    e.currentTarget.src = "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                    e.currentTarget.onerror = null;
                }}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
              
              <div className="absolute top-6 left-6">
                 <span className="bg-white/90 backdrop-blur text-jackal-900 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest">
                    {pkg.location}
                 </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col items-start">
               <div className="flex items-center text-jackal-500 text-xs font-medium mb-3 uppercase tracking-wide">
                  <Clock className="w-3.5 h-3.5 mr-1.5" />
                  {pkg.duration} Days / {pkg.duration - 1} Nights
               </div>
               
               <h3 className="text-2xl font-serif font-medium text-jackal-900 mb-2 leading-tight group-hover:text-luxury-gold transition-colors">
                  {pkg.title}
               </h3>
               
               <p className="text-jackal-600 font-light text-sm line-clamp-2 mb-4 leading-relaxed">
                  {pkg.description}
               </p>

               <div className="flex items-center justify-between w-full border-t border-jackal-200 pt-4 mt-auto">
                  <div>
                     <span className="text-[10px] text-jackal-400 uppercase tracking-widest block mb-0.5">Starting from</span>
                     <span className="text-lg font-serif font-bold text-jackal-900">${pkg.price.toLocaleString()}</span>
                  </div>
                  <button className="w-10 h-10 rounded-full border border-jackal-300 flex items-center justify-center text-jackal-900 group-hover:bg-jackal-900 group-hover:text-white transition-all">
                     <ArrowUpRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackageList;