'use client';

import { 
  DollarSign, 
  Users, 
  Activity, 
  TrendingUp, 
  MoreHorizontal, 
  Check, 
  X, 
  Receipt, 
  PersonStanding,
  Plus,
  Loader2
} from 'lucide-react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { statsService } from '@/services/stats-service';
import { appointmentService } from '@/services/appointment-service';

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: statsService.getOverview,
    // Add some mock fallback if backend isn't running yet so UI doesn't break
    placeholderData: {
      totalRevenue: 1240000,
      newPatients: 124,
      occupancyHeader: 92,
      growth: { revenue: 14.2, patients: 5.2 }
    }
  });

  const { data: appointments, isLoading: aptsLoading } = useQuery({
    queryKey: ['today-appointments'],
    queryFn: appointmentService.getToday,
    placeholderData: []
  });

  const isLoading = statsLoading || aptsLoading;

  return (
    <>
      {/* Welcome & CTA */}
      <div className="flex flex-wrap items-end justify-between gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 mb-8">
        <div>
          <h2 className="font-serif text-4xl font-bold text-text-dark tracking-tight">Executive Dashboard</h2>
          <p className="text-text-accent mt-2 font-medium text-sm tracking-wide">Overview of daily clinical performance.</p>
        </div>
        <button className="bg-primary hover:bg-[#d4a81a] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-[#edbc1d]/20 hover:shadow-[#edbc1d]/40">
          <Plus size={18} />
          New Appointment
        </button>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      )}

      {/* Stats Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500 delay-100 ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
        {/* Revenue Card */}
        <div className="bg-white p-8 rounded-2xl border border-border-light flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <DollarSign size={80} className="text-primary" />
          </div>
          <div className="flex justify-between items-start z-10">
            <p className="text-text-accent text-[11px] font-bold uppercase tracking-[0.2em] bg-cream-sidebar px-2 py-1 rounded">Total Revenue</p>
          </div>
          <div className="z-10">
            <p className="font-serif text-4xl font-bold text-text-dark">
              ฿{(stats?.totalRevenue ?? 0) >= 1000000 
                ? `${((stats?.totalRevenue ?? 0) / 1000000).toFixed(2)}M` 
                : (stats?.totalRevenue ?? 0).toLocaleString()}
            </p>
            <p className="text-primary text-xs font-bold flex items-center gap-1 mt-3 bg-cream-sidebar w-fit px-3 py-1.5 rounded-full border border-border-light">
              <TrendingUp size={14} />
              +{stats?.growth.revenue}% Growth
            </p>
          </div>
        </div>

        {/* New Patients Card */}
        <div className="bg-white p-8 rounded-2xl border border-border-light flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <Users size={80} className="text-primary" />
          </div>
          <div className="flex justify-between items-start z-10">
            <p className="text-text-accent text-[11px] font-bold uppercase tracking-[0.2em] bg-cream-sidebar px-2 py-1 rounded">New Patients</p>
          </div>
          <div className="z-10">
            <p className="font-serif text-4xl font-bold text-text-dark">{stats?.newPatients}</p>
            <div className="flex items-center gap-3 mt-3">
               <p className="text-primary text-xs font-bold flex items-center gap-1 bg-cream-sidebar px-3 py-1.5 rounded-full border border-border-light">
                  <TrendingUp size={14} />
                  +{stats?.growth.patients}%
               </p>
               <p className="text-xs text-text-accent font-medium">vs Last Month</p>
            </div>
          </div>
        </div>

        {/* Occupancy Card */}
        <div className="bg-white p-8 rounded-2xl border border-border-light flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <Activity size={80} className="text-primary" />
          </div>
          <div className="flex justify-between items-start z-10">
            <p className="text-text-accent text-[11px] font-bold uppercase tracking-[0.2em] bg-cream-sidebar px-2 py-1 rounded">Occupancy</p>
          </div>
          <div className="z-10 w-full">
            <div className="flex justify-between items-end mb-2">
                <p className="font-serif text-4xl font-bold text-text-dark">{stats?.occupancyHeader}%</p>
                <span className="text-xs text-primary font-bold">High Demand</span>
            </div>
            <div className="w-full bg-cream-sidebar h-2 rounded-full overflow-hidden border border-border-light">
              <div className="bg-primary h-full shadow-[0_0_10px_#edbc1d]" style={{ width: `${stats?.occupancyHeader}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500 delay-200 mt-8 ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
        {/* Today's Appointments - Left (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-serif text-2xl font-bold text-text-dark">Today&apos;s Schedule</h3>
            <a className="text-primary text-xs font-bold uppercase tracking-widest hover:text-[#d4a81a] transition-colors border-b-2 border-transparent hover:border-[#edbc1d] pb-1" href="#">View Full Calendar</a>
          </div>
          <div className="bg-white rounded-2xl border border-border-light overflow-hidden shadow-lg">
             <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream-sidebar border-b border-border-light">
                    <th className="px-8 py-5 text-[10px] uppercase font-bold tracking-widest text-text-accent">Time</th>
                    <th className="px-6 py-5 text-[10px] uppercase font-bold tracking-widest text-text-accent">Client</th>
                    <th className="px-6 py-5 text-[10px] uppercase font-bold tracking-widest text-text-accent">Service</th>
                    <th className="px-6 py-5 text-[10px] uppercase font-bold tracking-widest text-text-accent">Status</th>
                    <th className="px-6 py-5 text-[10px] uppercase font-bold tracking-widest text-text-accent text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f8f5ee]">
                  {appointments && appointments.length > 0 ? appointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-background-light transition-colors group">
                        <td className="px-8 py-6 text-sm font-bold text-text-dark font-mono">
                          {new Date(apt.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-4">
                             <div className="size-10 rounded-full bg-cream-sidebar flex items-center justify-center text-xs font-bold text-primary border border-border-light">
                                {apt.user?.full_name?.substring(0,2).toUpperCase() ?? 'PT'}
                             </div>
                            <p className="text-sm font-bold text-text-dark">{apt.user?.full_name ?? 'Patient'}</p>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-sm text-[#555] font-medium">{apt.service?.name ?? 'Loading...'}</td>
                        <td className="px-6 py-6">
                          <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
                              apt.status === 'COMPLETED' ? 'bg-primary text-white border-primary' :
                              apt.status === 'PENDING' ? 'bg-cream-sidebar text-text-accent border-border-light' :
                              'bg-[#f8f5ee] text-[#1b180d] border-[#e7e2cf]'
                          }`}>
                              {apt.status}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-right">
                          <button className="text-[#e7e2cf] hover:text-primary transition-colors p-2 hover:bg-cream-sidebar rounded-full">
                            <MoreHorizontal size={20} />
                          </button>
                        </td>
                      </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="px-8 py-10 text-center text-text-accent text-sm italic">
                        No appointments scheduled for today.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="bg-background-light p-5 text-center border-t border-border-light">
              <p className="text-xs text-text-accent font-medium">
                {appointments && appointments.length > 0 ? `Showing all ${appointments.length} scheduled for today` : 'Schedule is empty'}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Panels & Requests */}
        <div className="space-y-8">
           {/* Consultant Requests */}
           <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-bold text-text-dark">Requests</h3>
                <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">2 New</span>
              </div> 
              <div className="flex flex-col gap-4">
                {[1, 2].map((_, i) => (
                    <div key={i} className="bg-white border border-border-light p-5 rounded-2xl flex items-center gap-4 hover:border-[#edbc1d] transition-all cursor-pointer group shadow-sm hover:shadow-md">
                    <div className="size-12 rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-cream-sidebar text-text-accent font-bold border border-[#edbc1d]/20 group-hover:bg-primary group-hover:text-white transition-colors">
                        PS
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate text-text-dark">Pimchanok S.</p>
                        <p className="text-xs text-text-accent mt-0.5">Post-op follow up requested</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="size-9 flex items-center justify-center rounded-xl bg-cream-sidebar text-text-accent hover:bg-gray-100 transition-colors">
                            <X size={18} />
                        </button>
                        <button className="size-9 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-[#d4a81a] shadow-lg shadow-[#edbc1d]/30 transition-all hover:scale-105">
                            <Check size={18} />
                        </button>
                    </div>
                    </div>
                ))}
              </div>
           </div>

           {/* Management Tools */}
           <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-text-dark">Quick Tools</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/dashboard/billing" className="p-6 bg-cream-sidebar border border-border-light rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-primary hover:text-white hover:border-[#edbc1d] hover:shadow-lg hover:shadow-[#edbc1d]/20 transition-all group">
                <Receipt size={32} className="text-primary group-hover:text-white transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-dark group-hover:text-white transition-colors">Create Bill</span>
              </Link>
              <Link href="/dashboard/patients" className="p-6 bg-white border border-border-light rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-[#edbc1d] hover:scale-[1.02] hover:shadow-lg transition-all group">
                <PersonStanding size={32} className="text-text-dark group-hover:text-primary transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-dark">Register</span>
              </Link>
            </div>
           </div>
        </div>
      </div>
    </>
  );
}
