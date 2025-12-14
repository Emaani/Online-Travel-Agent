import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, User, Search, ShoppingBag, LayoutDashboard } from 'lucide-react';
import { BRAND_LOGO } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'packages', label: 'Our Collections', icon: Search },
    { id: 'dashboard', label: 'Agent Portal', icon: LayoutDashboard },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-jackal-50 font-sans text-luxury-charcoal">
      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? 'bg-white/95 backdrop-blur-md py-2 border-stone-200 shadow-sm' : 'bg-white py-4 border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer group" 
              onClick={() => setActiveTab('home')}
            >
              <img 
                src={BRAND_LOGO} 
                alt="Jackal Travel Agent" 
                className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-10">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`text-xs font-semibold uppercase tracking-widest transition-all duration-300 relative group py-2 ${
                    activeTab === item.id
                      ? 'text-luxury-gold'
                      : 'text-jackal-800 hover:text-luxury-gold'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-luxury-gold transform origin-left transition-transform duration-300 ${activeTab === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                </button>
              ))}
            </nav>

            {/* User Actions */}
            <div className="hidden md:flex items-center space-x-6">
              <button className="text-jackal-800 hover:text-luxury-gold transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="bg-jackal-900 text-white px-6 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold transition-colors duration-300">
                Book Now
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-jackal-900 hover:text-luxury-gold p-2"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 absolute w-full left-0 top-full shadow-lg animate-fadeIn">
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left text-sm font-bold uppercase tracking-widest ${
                    activeTab === item.id ? 'text-luxury-gold' : 'text-jackal-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-jackal-900 text-jackal-300 py-16 border-t border-luxury-gold/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
               {/* Footer Logo - Inverted/Brightened for dark background if needed */}
               <img 
                 src={BRAND_LOGO} 
                 alt="Jackal Wild Adventures" 
                 className="h-14 w-auto object-contain brightness-0 invert opacity-90" 
               />
            </div>
            <p className="text-sm font-light leading-relaxed max-w-md text-jackal-200">
              Curating bespoke safari experiences in East Africa since 2024. We specialize in crafting intimate encounters with nature, ensuring every journey is as unique as the traveler.
            </p>
          </div>
          
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Destinations</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Uganda & Gorillas</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Kenya & The Mara</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Tanzania & Serengeti</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Rwanda & Primates</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Concierge</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Private Charters</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Travel Insurance</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Sustainability</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 pt-8 border-t border-white/5 text-xs text-center font-light text-jackal-500">
          &copy; 2024 Jackal Wild Adventures. All rights reserved. | Crafted with precision.
        </div>
      </footer>
    </div>
  );
};

export default Layout;