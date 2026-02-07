import { Calendar, CreditCard, Users, Receipt, ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';

export default function AnalyticsPage() {
  return (
    <>
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h2 className="font-serif text-4xl font-bold text-[#1b180d] tracking-tight">Performance Analytics</h2>
          <p className="text-[#9a884c] mt-1 font-medium text-sm tracking-wide">Financial insights and clinical metrics.</p>
        </div>
        <div className="flex gap-3">
          <select className="bg-white border border-[#e7e2cf] text-[#1b180d] text-xs font-bold uppercase tracking-widest rounded-xl px-4 py-3 outline-none focus:border-[#edbc1d]">
             <option>This Month</option>
             <option>Last Quarter</option>
             <option>YTD</option>
          </select>
          <button className="bg-[#edbc1d] hover:bg-[#d4a81a] text-[#1a1814] px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-[#edbc1d]/20 hover:shadow-[#edbc1d]/40">
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-8 duration-500 delay-100">
         {[
           { label: "Total Revenue", value: "฿1.24M", change: "+14.2%", icon: <CreditCard size={24} /> },
           { label: "Appointments", value: "342", change: "+5.8%", icon: <Calendar size={24} /> },
           { label: "New Clients", value: "86", change: "+12.4%", icon: <Users size={24} /> },
           { label: "Avg. Ticket", value: "฿3,650", change: "-2.1%", icon: <Receipt size={24} /> }
         ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-[#e7e2cf] flex flex-col justify-between shadow-xl group hover:border-[#edbc1d]/30 transition-colors">
               <div className="flex justify-between items-start mb-4">
                  <span className="p-3 bg-[#f8f5ee] text-[#edbc1d] rounded-xl">{stat.icon}</span>
                  <span className={`text-[10px] font-bold px-2 py-1.5 rounded-lg flex items-center gap-1 ${stat.change.startsWith('+') ? 'bg-cream-sidebar text-primary border border-border-light' : 'bg-background-light text-text-dark border border-border-light'}`}>
                     {stat.change.startsWith('+') ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                     {stat.change}
                  </span>
               </div>
               <div>
                  <p className="text-[#9a884c] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                  <p className="font-serif text-3xl font-bold text-[#1b180d]">{stat.value}</p>
               </div>
            </div>
         ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500 delay-200">
         
         {/* Monthly Revenue Chart (Visual Simulation) */}
         <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-[#e7e2cf] shadow-xl">
            <h3 className="font-serif text-xl font-bold text-[#1b180d] mb-6">Revenue Trends</h3>
            <div className="h-64 flex items-end justify-between gap-2 md:gap-4 relative px-2">
               {/* Grid Lines */}
               <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                  <div className="border-t border-[#1b180d] w-full"></div>
                  <div className="border-t border-[#1b180d] w-full"></div>
                  <div className="border-t border-[#1b180d] w-full"></div>
                  <div className="border-t border-[#1b180d] w-full"></div>
                  <div className="border-t border-[#1b180d] w-full"></div>
               </div>
               
               {/* Bars */}
               {/* Bars */}
               {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                  <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-2 group">
                     <div 
                        className="w-full bg-[#1b180d] rounded-t-sm transition-all duration-700 ease-out group-hover:bg-[#edbc1d] relative hover:shadow-[0_0_15px_#edbc1d]/50"
                        style={{ height: `${h}%` }}
                     >
                       <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1b180d] text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 border border-[#edbc1d]">
                          ฿{h * 10}k
                       </div>
                     </div>
                     <span className="text-[10px] font-bold text-[#9a884c] uppercase">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
                  </div>
               ))}
            </div>
         </div>

         {/* Top Treatments (Progress Bars) */}
         <div className="bg-white p-8 rounded-3xl border border-[#e7e2cf] shadow-xl">
            <h3 className="font-serif text-xl font-bold text-[#1b180d] mb-6">Top Treatments</h3>
            <div className="space-y-6">
               {[
                  { name: "HIFU Lifting", count: 124, pct: 85 },
                  { name: "Botox & Fillers", count: 98, pct: 65 },
                  { name: "Pico Laser", count: 86, pct: 55 },
                  { name: "IV Vitamin Drip", count: 65, pct: 40 },
                  { name: "Facial Massage", count: 42, pct: 25 },
               ].map((item, i) => (
                  <div key={i}>
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-bold text-[#1b180d]">{item.name}</span>
                        <span className="text-xs font-bold text-[#9a884c]">{item.count} sessions</span>
                     </div>
                     <div className="h-2 w-full bg-[#f8f5ee] rounded-full overflow-hidden">
                        <div 
                           className="h-full bg-[#edbc1d] rounded-full shadow-[0_0_10px_#edbc1d]"
                           style={{ width: `${item.pct}%` }}
                        ></div>
                     </div>
                  </div>
               ))}
            </div>
            
            <Link href="/dashboard/services" className="block w-full text-center mt-8 py-3 bg-[#f8f5ee] text-[#1b180d] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#edbc1d] hover:text-[#1a1814] transition-colors">
               View All Services
            </Link>
         </div>
      </div>
    </>
  );
}
