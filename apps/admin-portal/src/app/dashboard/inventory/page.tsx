'use client';

import { 
  Package, 
  AlertCircle, 
  Truck, 
  Filter, 
  Download, 
  Plus, 
  ChevronRight,
  X
} from 'lucide-react';
import { useState } from 'react';

export default function InventoryPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6">
        <span className="text-[#9a884c] text-sm hover:text-[#edbc1d] transition-colors cursor-pointer">Admin</span>
        <ChevronRight size={14} className="text-[#9a884c]/40" />
        <span className="text-[#1b180d] text-sm font-medium">Inventory Management</span>
      </nav>

      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1b180d]">Product Stock</h1>
          <p className="text-[#9a884c] text-lg font-light italic">Refined control over clinic medical supplies and retail beauty.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#edbc1d] text-white font-bold rounded-lg hover:shadow-lg hover:bg-[#edbc1d]/90 transition-all shadow-md shadow-[#edbc1d]/20"
        >
          <Plus size={18} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1b180d]/20 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-[#fcfbf8] w-full max-w-lg rounded-2xl shadow-2xl border border-[#e7e2cf] overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-6 border-b border-[#e7e2cf] flex justify-between items-center">
                 <h3 className="font-serif text-xl font-bold text-[#1b180d]">Add New Product</h3>
                 <button onClick={() => setIsAddModalOpen(false)} className="text-[#9a884c] hover:bg-[#edbc1d]/10 hover:text-[#edbc1d] p-2 rounded-full transition-all"><X size={20} /></button>
              </div>
              
              <div className="p-8 space-y-6">
                 {/* Product Name */}
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Product Name</label>
                    <input type="text" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] placeholder:text-[#9a884c]/40 outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" placeholder="e.g. Gold Radiance Serum" />
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    {/* Category */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Category</label>
                        <select className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm appearance-none">
                           <option>Retail</option>
                           <option>Medical Supply</option>
                        </select>
                    </div>
                    {/* SKU */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">SKU Code</label>
                        <input type="text" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] placeholder:text-[#9a884c]/40 outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" placeholder="e.g. SER-001" />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    {/* Price */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Price (THB)</label>
                        <input type="number" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] placeholder:text-[#9a884c]/40 outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" placeholder="0.00" />
                    </div>
                    {/* Stock */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Initial Stock</label>
                        <input type="number" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] placeholder:text-[#9a884c]/40 outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" placeholder="0" />
                    </div>
                 </div>

                 <div className="pt-4 flex gap-3">
                    <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-[#e7e2cf] rounded-xl font-bold text-[#9a884c] hover:bg-[#f3f0e7] hover:text-[#1b180d] transition-colors">Cancel</button>
                    <button className="flex-1 py-3 bg-[#edbc1d] text-[#1b180d] rounded-xl font-bold hover:bg-[#d4a81a] shadow-lg shadow-[#edbc1d]/20 hover:shadow-[#edbc1d]/40 transition-all transform active:scale-95">Save Product</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Quick Stats Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white border border-[#e7e2cf] p-6 rounded-xl transition-all hover:border-[#edbc1d]/50 shadow-sm hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[#9a884c] text-sm font-bold uppercase tracking-widest">Total Stock Value</p>
            <Package size={24} className="text-[#edbc1d]" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-serif font-bold text-[#1b180d]">$142,850.00</h3>
            <span className="text-primary text-xs font-bold bg-cream-sidebar px-2 py-0.5 rounded-full border border-border-light">+2.4%</span>
          </div>
          <p className="text-xs text-[#9a884c]/60 mt-2 font-medium italic">Calculated across 428 SKUs</p>
        </div>
        <div className="bg-white border border-[#edbc1d]/30 p-6 rounded-xl transition-all shadow-[0_0_15px_rgba(236,185,19,0.1)] relative overflow-hidden group hover:shadow-[0_0_20px_rgba(236,185,19,0.2)]">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#edbc1d]/5 rounded-bl-full flex items-center justify-center pl-4 pt-[-4px]">
            <AlertCircle size={24} className="text-[#edbc1d] animate-pulse" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <p className="text-[#edbc1d] text-sm font-bold uppercase tracking-widest">Low Stock Alerts</p>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-serif font-bold text-[#1b180d]">8 Items</h3>
            <span className="text-[#edbc1d] text-xs font-bold uppercase tracking-tighter tracking-[1px] bg-[#edbc1d]/10 px-2 py-0.5 rounded-full border border-[#edbc1d]/20">Action Required</span>
          </div>
          <p className="text-xs text-[#9a884c] mt-2 font-medium italic">5 Medical, 3 Retail products</p>
        </div>
        <div className="bg-white border border-[#e7e2cf] p-6 rounded-xl transition-all hover:border-[#edbc1d]/50 shadow-sm hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[#9a884c] text-sm font-bold uppercase tracking-widest">Pending Orders</p>
            <Truck size={24} className="text-[#edbc1d]" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-serif font-bold text-[#1b180d]">12 Orders</h3>
            <span className="text-[#9a884c] text-xs font-bold bg-[#f3f0e7] px-2 py-0.5 rounded-full border border-[#e7e2cf]">5 Priority</span>
          </div>
          <p className="text-xs text-[#9a884c]/60 mt-2 font-medium italic">Estimated arrival: Oct 14 - Oct 18</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filtering */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 flex items-center gap-2 text-[#1b180d]">
              <Filter size={16} className="text-[#edbc1d]" />
              Categories
            </h4>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between px-4 py-2.5 bg-[#edbc1d]/10 text-[#edbc1d] border-l-4 border-[#edbc1d] rounded-r-lg font-bold transition-all shadow-sm">
                <span>All Items</span>
                <span className="text-xs opacity-60">428</span>
              </button>
              <button className="w-full flex items-center justify-between px-4 py-2.5 text-[#9a884c] hover:bg-[#f3f0e7] rounded-lg font-medium transition-all group hover:text-[#1b180d]">
                <span>Medical</span>
                <span className="text-xs opacity-60 group-hover:opacity-100">182</span>
              </button>
              <button className="w-full flex items-center justify-between px-4 py-2.5 text-[#9a884c] hover:bg-[#f3f0e7] rounded-lg font-medium transition-all group hover:text-[#1b180d]">
                <span>Retail</span>
                <span className="text-xs opacity-60 group-hover:opacity-100">144</span>
              </button>
            </div>
          </div>
          
          <div className="p-5 bg-[#edbc1d]/5 rounded-xl border border-[#edbc1d]/10">
             <p className="text-xs font-bold text-[#9a884c] uppercase tracking-tighter mb-2 italic flex items-center gap-2">
                <AlertCircle size={14} />
                Clinic Tip
             </p>
             <p className="text-xs text-[#9a884c] leading-relaxed">Consider restocking &quot;Latex Gloves&quot; today. Usage is up 15% this week.</p>
          </div>
        </aside>

        {/* Product Table Area */}
        <div className="flex-1 bg-white border border-[#e7e2cf] rounded-xl overflow-hidden shadow-sm">
           {/* Table Controls */}
           <div className="px-6 py-4 border-b border-[#f3f0e7] flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                 <p className="text-sm text-[#9a884c]">Showing <span className="font-bold text-[#1b180d]">1 - 4</span> of 428</p>
              </div>
              <div className="flex items-center gap-3">
                 <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#9a884c] border border-[#e7e2cf] rounded-lg hover:bg-[#f3f0e7] transition-all hover:text-[#1b180d]">
                    <Download size={16} /> Export
                 </button>
              </div>
           </div>
           
           {/* Table */}
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-[#fcfbf8] border-b border-[#f3f0e7]">
                       <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Product Info</th>
                       <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Category</th>
                       <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Stock Level</th>
                       <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Price</th>
                       <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest text-right">Action</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-[#f3f0e7]">
                    {/* Item 1 */}
                    <tr className="hover:bg-[#fcfbf8] transition-colors group">
                       <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                             <div className="size-12 rounded-lg bg-[#f3f0e7] border border-[#e7e2cf] flex items-center justify-center text-[#9a884c] font-bold text-xs">IMG</div>
                             <div>
                                <p className="font-bold text-[#1b180d] group-hover:text-[#edbc1d] transition-colors">Juvederm Voluma XC</p>
                                <p className="text-xs text-[#9a884c]">SKU: MD-FIL-002 • 2x1ml</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <span className="px-2.5 py-1 bg-cream-sidebar text-text-accent text-[10px] font-bold uppercase rounded-full border border-border-light">Medical</span>
                       </td>
                       <td className="px-6 py-5">
                          <div className="w-32">
                             <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-bold text-text-dark">2 left</span>
                                <span className="text-[10px] text-[#9a884c]">Threshold: 5</span>
                             </div>
                             <div className="h-1.5 w-full bg-[#f3f0e7] rounded-full overflow-hidden">
                                <div className="h-full bg-text-dark w-[15%]"></div>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <p className="text-sm font-bold text-[#1b180d]">$420.00</p>
                       </td>
                       <td className="px-6 py-5 text-right">
                          <button className="px-4 py-1.5 bg-[#edbc1d] text-white text-xs font-bold rounded-lg hover:shadow-md transition-all hover:bg-[#d4a81a]">Restock</button>
                       </td>
                    </tr>
                    {/* Item 2 */}
                    <tr className="hover:bg-[#fcfbf8] transition-colors group">
                       <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                             <div className="size-12 rounded-lg bg-[#f3f0e7] border border-[#e7e2cf] flex items-center justify-center text-[#9a884c] font-bold text-xs">IMG</div>
                             <div>
                                <p className="font-bold text-[#1b180d] group-hover:text-[#edbc1d] transition-colors">Aura Gold Serum</p>
                                <p className="text-xs text-[#9a884c]">SKU: RT-SRM-089 • 50ml</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <span className="px-2.5 py-1 bg-cream-sidebar text-text-dark text-[10px] font-bold uppercase rounded-full border border-border-light">Retail</span>
                       </td>
                       <td className="px-6 py-5">
                          <div className="w-32">
                             <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-bold text-[#edbc1d]">8 left</span>
                                <span className="text-[10px] text-[#9a884c]">Threshold: 10</span>
                             </div>
                             <div className="h-1.5 w-full bg-[#f3f0e7] rounded-full overflow-hidden">
                                <div className="h-full bg-[#edbc1d] w-[45%]"></div>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-5">
                          <p className="text-sm font-bold text-[#1b180d]">$125.00</p>
                       </td>
                       <td className="px-6 py-5 text-right">
                          <button className="px-4 py-1.5 border border-[#edbc1d] text-[#edbc1d] hover:bg-[#edbc1d] hover:text-white text-xs font-bold rounded-lg transition-all">Restock</button>
                       </td>
                    </tr>
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  );
}
