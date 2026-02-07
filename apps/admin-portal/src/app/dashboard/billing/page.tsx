"use client";

import { Receipt, DollarSign, Plus, Filter, MoreHorizontal, AlertCircle } from 'lucide-react';

export default function BillingPage() {

  const INVOICES = [
    { id: "INV-2023-001", patient: "Nattawat K.", date: "Oct 12, 2023", amount: "฿4,500", status: "Paid", items: "HydraFacial" },
    { id: "INV-2023-002", patient: "Sarah J.", date: "Oct 12, 2023", amount: "฿15,000", status: "Pending", items: "Botox (50u)" },
    { id: "INV-2023-003", patient: "Ploypailin M.", date: "Oct 11, 2023", amount: "฿2,900", status: "Paid", items: "IV Drip" },
    { id: "INV-2023-004", patient: "Michael C.", date: "Oct 10, 2023", amount: "฿45,000", status: "Overdue", items: "Thermage FLX" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#1b180d] tracking-tight">Billing & Invoices</h2>
          <p className="text-[#9a884c] text-sm font-medium tracking-wide mt-1">Manage payments, invoices, and financial records.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-[#edbc1d] text-white font-bold rounded-xl hover:bg-[#d4a81a] transition-all shadow-lg shadow-[#edbc1d]/20 active:scale-95">
          <Plus size={18} />
          <span className="text-xs uppercase tracking-widest">Create Invoice</span>
        </button>
      </div>

      {/* Stats Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm">
             <div className="flex justify-between items-start mb-4">
                 <p className="text-[#9a884c] text-xs font-bold uppercase tracking-widest">Pending Payment</p>
                 <Receipt className="text-[#edbc1d]" size={24} />
             </div>
             <p className="font-serif text-3xl font-bold text-[#1b180d]">฿15,000</p>
             <p className="text-xs text-[#9a884c] mt-2">from 1 invoice</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm">
             <div className="flex justify-between items-start mb-4">
                 <p className="text-[#9a884c] text-xs font-bold uppercase tracking-widest">Total Revenue (Oct)</p>
                 <DollarSign className="text-primary" size={24} />
             </div>
             <p className="font-serif text-3xl font-bold text-[#1b180d]">฿67,400</p>
             <p className="text-primary text-xs font-bold mt-2">+12% vs last month</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm">
             <div className="flex justify-between items-start mb-4">
                 <p className="text-[#9a884c] text-xs font-bold uppercase tracking-widest">Overdue</p>
                 <AlertCircle className="text-text-dark" size={24} />
             </div>
             <p className="font-serif text-3xl font-bold text-[#1b180d]">฿45,000</p>
             <p className="text-text-dark text-xs font-bold mt-2">1 invoice requires action</p>
          </div>
      </div>

      {/* Invoices List */}
      <div className="bg-white border border-[#e7e2cf] rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#f3f0e7] flex justify-between items-center">
              <h3 className="font-bold text-[#1b180d]">Recent Invoices</h3>
              <button className="flex items-center gap-2 text-xs font-bold text-[#9a884c] hover:text-[#1b180d] transition-colors border border-[#e7e2cf] px-3 py-1.5 rounded-lg hover:bg-[#f3f0e7]">
                  <Filter size={14} /> Filter
              </button>
          </div>
          <div className="overflow-x-auto">
              <table className="w-full text-left">
                  <thead className="bg-[#fcfbf8] border-b border-[#f3f0e7]">
                      <tr>
                          <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Invoice ID</th>
                          <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Patient</th>
                          <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Date</th>
                          <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Amount</th>
                          <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest">Status</th>
                          <th className="px-6 py-4 text-xs font-bold text-[#9a884c] uppercase tracking-widest text-right">Action</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f3f0e7]">
                      {INVOICES.map((inv) => (
                          <tr key={inv.id} className="hover:bg-[#fcfbf8] transition-colors group">
                              <td className="px-6 py-4 font-mono text-sm font-medium text-[#1b180d]">{inv.id}</td>
                              <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                      <div className="size-8 rounded-full bg-[#f3f0e7] flex items-center justify-center text-xs font-bold text-[#9a884c]">
                                          {inv.patient.charAt(0)}
                                      </div>
                                      <div>
                                          <p className="text-sm font-bold text-[#1b180d]">{inv.patient}</p>
                                          <p className="text-xs text-[#9a884c]">{inv.items}</p>
                                      </div>
                                  </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-[#555]">{inv.date}</td>
                              <td className="px-6 py-4 font-bold text-[#1b180d]">{inv.amount}</td>
                              <td className="px-6 py-4">
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                                      inv.status === 'Paid' ? 'bg-primary text-white border-primary' :
                                      inv.status === 'Pending' ? 'bg-cream-sidebar text-text-accent border-border-light' :
                                      'bg-[#1b180d] text-white border-black'
                                  }`}>
                                      {inv.status}
                                  </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                  <button className="text-[#9a884c] hover:text-[#1b180d] p-2 hover:bg-[#f3f0e7] rounded-full transition-all">
                                      <MoreHorizontal size={18} />
                                  </button>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </div>
    </div>
  );
}

