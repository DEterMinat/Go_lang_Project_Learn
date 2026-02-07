"use client";

import { Search, Filter, Plus, MoreHorizontal, X } from 'lucide-react';
import { useState } from 'react';

// Mock Services Data
const SERVICES = [
  { id: 1, name: "HIFU Lifting", category: "Lifting", price: 15000, duration: "60 min", status: "Active" },
  { id: 2, name: "Botox (Allergan)", category: "Injectable", price: 4500, duration: "30 min", status: "Active" },
  { id: 3, name: "Pico Laser", category: "Laser", price: 8000, duration: "45 min", status: "Active" },
  { id: 4, name: "IV Vitamin Drip", category: "Wellness", price: 2900, duration: "45 min", status: "Active" },
  { id: 5, name: "Facial Massage", category: "Treatment", price: 1200, duration: "60 min", status: "Active" },
  { id: 6, name: "Juvederm Filler", category: "Injectable", price: 12000, duration: "45 min", status: "Active" },
  { id: 7, name: "Acne Clear", category: "Treatment", price: 1500, duration: "45 min", status: "Active" },
  { id: 8, name: "Thermage FLX", category: "Lifting", price: 45000, duration: "90 min", status: "Active" },
];

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredServices = SERVICES.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#1b180d] tracking-tight">Services Menu</h2>
          <p className="text-[#9a884c] text-sm font-medium tracking-wide mt-1">Manage treatments, pricing, and duration.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#1b180d] text-white font-bold rounded-xl hover:bg-[#333] transition-all shadow-lg shadow-[#1b180d]/20 active:scale-95"
        >
          <Plus size={18} />
          <span className="text-xs uppercase tracking-widest">Add Service</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a884c] group-focus-within:text-[#edbc1d] transition-colors" size={20} />
          <input 
            className="w-full bg-white border border-[#e7e2cf] rounded-xl py-3 pl-10 pr-4 focus:border-[#edbc1d] focus:ring-1 focus:ring-[#edbc1d] text-sm text-[#1b180d] placeholder:text-[#9a884c]/50 outline-none transition-all shadow-sm" 
            placeholder="Search services..." 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
           <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#e7e2cf] rounded-xl py-3 text-[#1b180d] font-bold text-sm hover:border-[#edbc1d] transition-colors shadow-sm">
             <Filter size={16} /> Filters
           </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredServices.map((service) => (
          <div key={service.id} className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm hover:shadow-xl hover:border-[#edbc1d]/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
               <button className="text-[#9a884c] hover:text-[#edbc1d]"><MoreHorizontal size={20} /></button>
            </div>
            
            <div className="mb-4">
               <span className="px-2.5 py-1 rounded-lg bg-[#f8f5ee] text-[#edbc1d] text-[10px] font-bold uppercase tracking-widest border border-[#e7e2cf]">
                  {service.category}
               </span>
            </div>
            
            <h3 className="font-serif text-lg font-bold text-[#1b180d] mb-2 group-hover:text-[#edbc1d] transition-colors">{service.name}</h3>
            
            <div className="flex items-end justify-between mt-6">
               <div>
                  <p className="text-[10px] uppercase font-bold text-[#9a884c] tracking-wider mb-0.5">Price</p>
                  <p className="font-serif text-xl font-bold text-[#1b180d]">฿{service.price.toLocaleString()}</p>
               </div>
               <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-[#9a884c] tracking-wider mb-0.5">Duration</p>
                  <p className="font-medium text-sm text-[#1b180d]">{service.duration}</p>
               </div>
            </div>
            
            <div className="absolute inset-x-0 bottom-0 h-1 bg-[#edbc1d] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </div>
        ))}
      </div>

      {/* Add Service Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1b180d]/20 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#fcfbf8] w-full max-w-lg rounded-2xl shadow-2xl border border-[#e7e2cf] overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-[#e7e2cf] flex justify-between items-center bg-white">
                    <h3 className="font-serif text-xl font-bold text-[#1b180d]">Add New Service</h3>
                    <button onClick={() => setIsAddModalOpen(false)} className="text-[#9a884c] hover:bg-[#edbc1d]/10 hover:text-[#edbc1d] p-2 rounded-full transition-all"><X size={20} /></button>
                </div>
                
                <div className="p-8 space-y-6">
                    {/* Service Name */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Service Name</label>
                        <input type="text" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" placeholder="e.g. Ultraformer III" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {/* Category */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Category</label>
                            <select className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm appearance-none">
                                <option>Lifting</option>
                                <option>Injectable</option>
                                <option>Laser</option>
                                <option>Treatment</option>
                                <option>Wellness</option>
                            </select>
                        </div>
                         {/* Duration */}
                         <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Duration</label>
                            <select className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm appearance-none">
                                <option>30 min</option>
                                <option>45 min</option>
                                <option>60 min</option>
                                <option>90 min</option>
                            </select>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Price (THB)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a884c] font-bold">฿</span>
                            <input type="number" className="w-full bg-white border border-[#e7e2cf] rounded-xl pl-8 pr-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm font-bold" placeholder="0.00" />
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-[#e7e2cf] rounded-xl font-bold text-[#9a884c] hover:bg-[#f3f0e7] hover:text-[#1b180d] transition-colors">Cancel</button>
                        <button className="flex-1 py-3 bg-[#edbc1d] text-[#1b180d] rounded-xl font-bold hover:bg-[#d4a81a] shadow-lg shadow-[#edbc1d]/20 hover:shadow-[#edbc1d]/40 transition-all transform active:scale-95">Save Service</button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
