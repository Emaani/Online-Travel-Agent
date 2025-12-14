import React, { useState } from 'react';
import { TravelPackage } from '../types';
import { Check, CreditCard, Calendar, User, ChevronRight, ChevronLeft } from 'lucide-react';

interface BookingFlowProps {
  pkg: TravelPackage;
  onCancel: () => void;
  onComplete: () => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ pkg, onCancel, onComplete }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    guests: 2,
    specialRequests: ''
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onComplete();
    }, 2000);
  };

  const totalAmount = pkg.price * formData.guests;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Progress Steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-stone-200 -z-10"></div>
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex flex-col items-center bg-stone-50 px-2`}>
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                  step >= s ? 'bg-jackal-500 text-white' : 'bg-stone-300 text-stone-500'
                }`}
              >
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              <span className="text-xs font-medium mt-2 text-stone-600">
                {s === 1 ? 'Details' : s === 2 ? 'Review' : 'Payment'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden">
        <div className="bg-stone-50 px-8 py-4 border-b border-stone-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-stone-800">Booking: {pkg.title}</h2>
          <span className="text-jackal-700 font-bold">${totalAmount.toLocaleString()}</span>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-jackal-500 focus:outline-none"
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-jackal-500 focus:outline-none"
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-jackal-500 focus:outline-none"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-jackal-500 focus:outline-none"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-jackal-500 focus:outline-none"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Number of Guests</label>
                  <select
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-jackal-500 focus:outline-none bg-white"
                    value={formData.guests}
                    onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} Guests</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                <h3 className="text-md font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">Trip Summary</h3>
                <div className="space-y-3 text-sm">
                   <div className="flex justify-between">
                      <span className="text-stone-500">Package</span>
                      <span className="font-medium text-stone-900">{pkg.title}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-stone-500">Date</span>
                      <span className="font-medium text-stone-900">{formData.date}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-stone-500">Guests</span>
                      <span className="font-medium text-stone-900">{formData.guests} Adults</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-stone-500">Primary Contact</span>
                      <span className="font-medium text-stone-900">{formData.firstName} {formData.lastName}</span>
                   </div>
                </div>
              </div>

              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                 <h3 className="text-md font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">Price Breakdown</h3>
                 <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-stone-500">Package Price x {formData.guests}</span>
                      <span className="font-medium text-stone-900">${(pkg.price * formData.guests).toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-stone-500">Taxes & Fees (5%)</span>
                      <span className="font-medium text-stone-900">${(pkg.price * formData.guests * 0.05).toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between pt-3 border-t border-stone-200 text-lg font-bold">
                      <span className="text-stone-900">Total</span>
                      <span className="text-jackal-700">${(pkg.price * formData.guests * 1.05).toLocaleString()}</span>
                   </div>
                 </div>
              </div>
            </div>
          )}

          {step === 3 && (
             <div className="space-y-8 animate-fadeIn text-center py-8">
               <div className="mx-auto w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                 <CreditCard className="w-8 h-8 text-stone-600" />
               </div>
               <div>
                 <h3 className="text-xl font-bold text-stone-900">Mock Payment Gateway</h3>
                 <p className="text-stone-500 mt-2">In production, this would render Stripe Elements.</p>
               </div>
               <div className="max-w-xs mx-auto bg-stone-50 p-4 rounded-lg border border-stone-200 text-left">
                  <div className="mb-3">
                    <div className="text-xs text-stone-400 uppercase">Card Number</div>
                    <div className="font-mono text-stone-600">•••• •••• •••• 4242</div>
                  </div>
                  <div className="flex justify-between">
                     <div>
                       <div className="text-xs text-stone-400 uppercase">Expiry</div>
                       <div className="font-mono text-stone-600">12/25</div>
                     </div>
                     <div>
                       <div className="text-xs text-stone-400 uppercase">CVC</div>
                       <div className="font-mono text-stone-600">•••</div>
                     </div>
                  </div>
               </div>
             </div>
          )}

          {/* Controls */}
          <div className="mt-10 flex justify-between pt-6 border-t border-stone-100">
            {step > 1 ? (
               <button
               type="button"
               onClick={handleBack}
               className="flex items-center text-stone-600 font-medium hover:text-stone-900 px-4 py-2"
               disabled={isLoading}
             >
               <ChevronLeft className="w-4 h-4 mr-2" /> Back
             </button>
            ) : (
              <button
                type="button"
                onClick={onCancel}
                className="text-stone-500 hover:text-red-500 font-medium px-4 py-2"
              >
                Cancel
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={step === 1 && (!formData.firstName || !formData.lastName || !formData.email)}
                className="bg-stone-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-jackal-500 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center shadow-lg w-full justify-center md:w-auto"
              >
                {isLoading ? 'Processing...' : `Pay $${(pkg.price * formData.guests * 1.05).toLocaleString()}`}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingFlow;
