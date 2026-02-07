"use client";

import Link from "next/link";
import { useState } from "react";

// Mock Data
const MOCK_PATIENTS = [
  { 
    id: 9902, 
    name: "Priya Vachirawit", 
    email: "priya@example.com", 
    tier: "Diamond VIP", 
    ltv: "฿485,000", 
    last: "12 Oct 2023", 
    treatment: "Ultherapy Gold",
    color: "bg-gradient-to-r from-[#f5d16c] to-[#c49300]"
  },
  { 
    id: 8120, 
    name: "Nattapol Somsak", 
    email: "nattapol@example.com", 
    tier: "Gold Tier", 
    ltv: "฿242,500", 
    last: "05 Nov 2023", 
    treatment: "PRP Therapy",
    color: "bg-slate-200 text-slate-700"
  },
  { 
    id: 7721, 
    name: "Araya Sirisena", 
    email: "araya@example.com", 
    tier: "Diamond VIP", 
    ltv: "฿720,000", 
    last: "28 Oct 2023", 
    treatment: "Stem Cell Facelift",
    color: "bg-gradient-to-r from-[#f5d16c] to-[#c49300]"
  },
  { 
    id: 1025, 
    name: "Chaiyapol Lert", 
    email: "chaiyapol@example.com", 
    tier: "Platinum Tier", 
    ltv: "฿115,000", 
    last: "15 Nov 2023", 
    treatment: "HydraFacial Elite",
    color: "bg-slate-300 text-slate-800"
  },
  { 
    id: 6602, 
    name: "Maneerat Thai", 
    email: "maneerat@example.com", 
    tier: "Gold Tier", 
    ltv: "฿310,400", 
    last: "02 Nov 2023", 
    treatment: "Botox Renewal",
    color: "bg-slate-200 text-slate-700"
  }
];

export default function PatientsPage() {
  const [filter, setFilter] = useState("All");
  
  const users = MOCK_PATIENTS.filter(user => {
    if (filter === "All") return true;
    if (filter === "Diamond") return user.tier.includes("Diamond");
    if (filter === "Gold") return user.tier.includes("Gold");
    return true;
  });

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1b180d] text-xl font-bold tracking-tight">Elite Club Member Directory</h2>
          <p className="text-[#9a884c] text-sm tracking-wide">Managing {MOCK_PATIENTS.length} premium tier members</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2.5 bg-[#f3f0e7] text-[#1b180d] text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-[#e7e2cf] transition-colors shadow-sm hover:shadow-md">
              <span className="material-symbols-outlined !text-[18px]">ios_share</span>
              Export
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/dashboard/analytics" className="group">
            <div className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm hover:border-[#edbc1d] hover:shadow-lg transition-all duration-300 h-full">
            <div className="flex justify-between items-start mb-4">
                <p className="text-[#9a884c] text-xs font-bold uppercase tracking-widest group-hover:text-[#edbc1d] transition-colors">Total Elite Members</p>
                <span className="text-[#078812] text-xs font-bold bg-[#078812]/10 px-2 py-1 rounded-full">+5.4%</span>
            </div>
            <h3 className="text-3xl font-bold text-[#1b180d] tracking-tight">{MOCK_PATIENTS.length}</h3>
            <p className="text-[#9a884c] text-[11px] mt-2">Active memberships across 3 tiers</p>
            </div>
        </Link>
        
        <Link href="/dashboard/analytics" className="group">
            <div className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm hover:border-[#edbc1d] hover:shadow-lg transition-all duration-300 h-full">
            <div className="flex justify-between items-start mb-4">
                <p className="text-[#9a884c] text-xs font-bold uppercase tracking-widest group-hover:text-[#edbc1d] transition-colors">Retention Rate</p>
                <span className="text-[#078812] text-xs font-bold bg-[#078812]/10 px-2 py-1 rounded-full">+1.2%</span>
            </div>
            <h3 className="text-3xl font-bold text-[#1b180d] tracking-tight">98.2%</h3>
            <p className="text-[#9a884c] text-[11px] mt-2">VIP members staying over 24 months</p>
            </div>
        </Link>

        <Link href="/dashboard/analytics" className="group">
            <div className="bg-white p-6 rounded-2xl border border-[#e7e2cf] shadow-sm hover:border-[#edbc1d] hover:shadow-lg transition-all duration-300 h-full">
            <div className="flex justify-between items-start mb-4">
                <p className="text-[#9a884c] text-xs font-bold uppercase tracking-widest group-hover:text-[#edbc1d] transition-colors">Growth Forecast</p>
                <span className="text-[#edbc1d] text-xs font-bold bg-[#edbc1d]/10 px-2 py-1 rounded-full">Optimized</span>
            </div>
            <h3 className="text-3xl font-bold text-[#1b180d] tracking-tight">+12%</h3>
            <p className="text-[#9a884c] text-[11px] mt-2">Projected new VIP sign-ups next month</p>
            </div>
        </Link>
      </section>

      {/* Patient Grid Header */}
      <div className="flex items-center justify-between border-b border-[#e7e2cf] pb-4">
        {/* Filters */}
        <div className="flex gap-8">
            <button 
                onClick={() => setFilter("All")}
                className={`text-sm font-bold pb-4 tracking-wide transition-all ${filter === "All" ? "border-b-2 border-[#edbc1d] text-[#1b180d]" : "text-[#9a884c] hover:text-[#1b180d]"}`}
            >
                All Members
            </button>
            <button 
                onClick={() => setFilter("Diamond")}
                className={`text-sm font-bold pb-4 tracking-wide transition-all ${filter === "Diamond" ? "border-b-2 border-[#edbc1d] text-[#1b180d]" : "text-[#9a884c] hover:text-[#1b180d]"}`}
            >
                Diamond Tier
            </button>
            <button 
                onClick={() => setFilter("Gold")}
                className={`text-sm font-bold pb-4 tracking-wide transition-all ${filter === "Gold" ? "border-b-2 border-[#edbc1d] text-[#1b180d]" : "text-[#9a884c] hover:text-[#1b180d]"}`}
            >
                Gold Tier
            </button>
        </div>
      </div>

      {/* Members Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user) => (
          <Link href={`/dashboard/patients/${user.id}`} key={user.id}>
            <div className="bg-white border border-[#e7e2cf] rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-[#edbc1d]/10 hover:border-[#edbc1d]/50 transition-all duration-300 relative cursor-pointer h-full">
                <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                    <div className="size-16 rounded-2xl bg-[#f3f0e7] flex items-center justify-center text-2xl font-bold text-[#9a884c] border-2 border-[#f3f0e7] group-hover:scale-105 transition-transform">
                    {user.name.charAt(0)}
                    </div>
                    <div className={`px-3 py-1 rounded-lg shadow-sm ${user.color}`}>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{user.tier}</span>
                    </div>
                </div>
                <div>
                    <h5 className="text-lg font-bold text-[#1b180d] mb-1 group-hover:text-[#edbc1d] transition-colors">{user.name}</h5>
                    <p className="text-[#9a884c] text-xs mb-4">{user.email}</p>
                    <div className="space-y-3 pt-4 border-t border-[#f3f0e7]">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#9a884c]">Total Spend (LTV)</span>
                          <span className="font-bold text-[#1b180d]">{user.ltv}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-[#9a884c]">Last Visit</span>
                          <span className="font-bold text-[#1b180d]">{user.last}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-[#9a884c]">Primary Treatment</span>
                          <span className="font-bold text-[#1b180d]">{user.treatment}</span>
                        </div>
                    </div>
                </div>
                </div>
                {/* Hover Actions */}
                <div className="bg-[#f3f0e7] px-6 py-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-0 left-0 right-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#edbc1d] group-hover:text-[#d4a81a] transition-colors flex items-center gap-1">
                    View Full Chart
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </span>
                </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

