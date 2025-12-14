import React, { useEffect, useState } from 'react';
import { MOCK_ANALYTICS } from '../constants';
import { leadService } from '../services/leadService';
import { LeadData } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { DollarSign, ShoppingBag, TrendingUp, Users, Globe, Crosshair, MessageSquare } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [aiLeads, setAiLeads] = useState<LeadData[]>([]);

  useEffect(() => {
    // In a real app, this would be a subscription or polling
    setAiLeads(leadService.getLeads());
    
    // Poll for updates every 5 seconds to show "real-time" aspect
    const interval = setInterval(() => {
        setAiLeads([...leadService.getLeads()]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h2 className="text-3xl font-serif font-bold text-stone-900">Executive Dashboard</h2>
        <p className="text-stone-500">Real-time performance metrics and AI lead generation status.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
             <div className="p-3 bg-green-100 rounded-full">
               <DollarSign className="w-6 h-6 text-green-700" />
             </div>
             <span className="text-green-600 text-sm font-bold flex items-center">
               <TrendingUp className="w-3 h-3 mr-1" /> +12%
             </span>
          </div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">Total Revenue</p>
          <h3 className="text-2xl font-bold text-stone-900">${MOCK_ANALYTICS.revenue.toLocaleString()}</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
             <div className="p-3 bg-blue-100 rounded-full">
               <ShoppingBag className="w-6 h-6 text-blue-700" />
             </div>
             <span className="text-blue-600 text-sm font-bold flex items-center">
               <TrendingUp className="w-3 h-3 mr-1" /> +5%
             </span>
          </div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">Total Bookings</p>
          <h3 className="text-2xl font-bold text-stone-900">{MOCK_ANALYTICS.bookings}</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
           <div className="flex items-center justify-between mb-4">
             <div className="p-3 bg-indigo-100 rounded-full">
               <MessageSquare className="w-6 h-6 text-indigo-700" />
             </div>
             <span className="text-indigo-600 text-sm font-bold flex items-center">
               Live
             </span>
          </div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">AI Chat Leads</p>
          <h3 className="text-2xl font-bold text-stone-900">{aiLeads.length}</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex items-center justify-between mb-4">
             <div className="p-3 bg-orange-100 rounded-full">
               <Crosshair className="w-6 h-6 text-orange-700" />
             </div>
             <span className="text-green-600 text-sm font-bold flex items-center">
               <TrendingUp className="w-3 h-3 mr-1" /> +8%
             </span>
          </div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">Upsell Conversion</p>
          <h3 className="text-2xl font-bold text-stone-900">22%</h3>
        </div>
      </div>

      {/* AI Leads Section */}
      <div className="bg-jackal-900 text-white rounded-2xl p-6 mb-10 shadow-lg">
        <h3 className="text-lg font-bold mb-4 flex items-center">
           <MessageSquare className="w-5 h-5 mr-2 text-jackal-300" />
           Real-Time AI Captured Leads
        </h3>
        <div className="overflow-x-auto">
           {aiLeads.length > 0 ? (
               <table className="w-full text-sm text-left text-stone-300">
                  <thead className="text-xs uppercase bg-stone-800 text-stone-400">
                     <tr>
                        <th className="px-6 py-3">Time</th>
                        <th className="px-6 py-3">Name</th>
                        <th className="px-6 py-3">Email / Phone</th>
                        <th className="px-6 py-3">Interest</th>
                        <th className="px-6 py-3">Status</th>
                     </tr>
                  </thead>
                  <tbody>
                     {aiLeads.map((lead) => (
                         <tr key={lead.id} className="border-b border-stone-800 hover:bg-stone-800/50 transition-colors">
                            <td className="px-6 py-4">{lead.timestamp.toLocaleTimeString()}</td>
                            <td className="px-6 py-4 font-bold text-white">{lead.name}</td>
                            <td className="px-6 py-4">
                                {lead.email}
                                {lead.phone && <div className="text-xs text-stone-500">{lead.phone}</div>}
                            </td>
                            <td className="px-6 py-4 text-jackal-300">{lead.interest}</td>
                            <td className="px-6 py-4"><span className="bg-green-900 text-green-300 px-2 py-1 rounded text-xs uppercase tracking-wide">{lead.status}</span></td>
                         </tr>
                     ))}
                  </tbody>
               </table>
           ) : (
               <div className="p-8 text-center text-stone-500 italic">No AI leads captured in this session yet.</div>
           )}
        </div>
      </div>

      {/* Web Leads Section (Legacy) */}
      <div className="bg-white rounded-2xl p-6 mb-10 shadow-sm border border-stone-100">
        <h3 className="text-lg font-bold mb-4 flex items-center text-stone-900">
           <Globe className="w-5 h-5 mr-2 text-stone-500" />
           Web Scraper Opportunities
        </h3>
        <div className="overflow-x-auto">
           <table className="w-full text-sm text-left text-stone-600">
              <thead className="text-xs uppercase bg-stone-50 text-stone-500">
                 <tr>
                    <th className="px-6 py-3">Source</th>
                    <th className="px-6 py-3">Interest Signal</th>
                    <th className="px-6 py-3">Potential Value</th>
                    <th className="px-6 py-3">Status</th>
                 </tr>
              </thead>
              <tbody>
                 <tr className="border-b border-stone-100">
                    <td className="px-6 py-4">TripAdvisor Forum</td>
                    <td className="px-6 py-4">Searching "Luxury Kenya Safari"</td>
                    <td className="px-6 py-4 text-green-600 font-bold">$8,500</td>
                    <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Engaging</span></td>
                 </tr>
                 <tr className="border-b border-stone-100">
                    <td className="px-6 py-4">Twitter/X</td>
                    <td className="px-6 py-4">Hashtag #GorillaTrekking</td>
                    <td className="px-6 py-4 text-green-600 font-bold">$3,200</td>
                    <td className="px-6 py-4"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Identified</span></td>
                 </tr>
              </tbody>
           </table>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <h3 className="text-lg font-bold text-stone-900 mb-6">Revenue Trend (YTD)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ANALYTICS.monthlyRevenue}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#b48b7d" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#b48b7d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 12}} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="value" stroke="#b48b7d" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <h3 className="text-lg font-bold text-stone-900 mb-6">Popular Packages</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ANALYTICS.popularPackages} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e5e5" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fill: '#78716c', fontSize: 11}} />
                <Tooltip cursor={{fill: '#f5f5f4'}} contentStyle={{borderRadius: '8px', border: 'none'}} />
                <Bar dataKey="bookings" fill="#4a3b32" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;