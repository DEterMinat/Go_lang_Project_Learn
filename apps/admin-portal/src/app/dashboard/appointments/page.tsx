"use client";

import { 
  Clock, 
  User, 
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
  MapPin,
  Phone
} from 'lucide-react';
import { useState } from 'react';

type Appointment = {
  time: string;
  name: string;
  type: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  duration?: string;
  doctor?: string;
  date?: string;
};

export default function AppointmentsPage() {
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date()); // Defaults to Today

  // Navigation Handlers
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthYearString = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Dynamic Calendar Grid Generation
  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1).getDay(); // 0 = Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Create array with empty slots for padding before 1st day
    const prefix = Array(firstDay).fill(null);
    // Create array of days 1..31
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    
    // Combine
    const allDays = [...prefix, ...days];
    
    // Fill to ensure at least 35 cells (5 rows)
    // If > 35, we need 42 slots (6 rows)
    const totalSlots = allDays.length > 35 ? 42 : 35;
    const suffix = Array(totalSlots - allDays.length).fill(null);
     
    return [...allDays, ...suffix];
  };

  const calendarDays = getCalendarDays();

  const appointments: Record<number, Appointment[]> = {
    4: [{ time: "09:00 AM", name: "Sarah J.", type: "Botox", status: "confirmed", duration: "30 mins", doctor: "Dr. Amara" }],
    12: [{ time: "02:00 PM", name: "Ploypailin", type: "IV Drip", status: "confirmed", duration: "60 mins", doctor: "Dr. Somchai" }],
    24: [
        { time: "09:00 AM", name: "Nattawat K.", type: "HIFU", status: "confirmed", duration: "45 mins", doctor: "Dr. Amara" },
        { time: "10:30 AM", name: "Sarah J.", type: "Botox", status: "pending", duration: "30 mins", doctor: "Dr. Somchai" },
    ],
    28: [{ time: "11:15 AM", name: "Michael C.", type: "Facial", status: "confirmed", duration: "90 mins", doctor: "Dr. Amara" }]
  };

  return (
    <div className="space-y-8 h-[calc(100vh-140px)] flex flex-col relative">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-[#1b180d] text-xl font-bold tracking-tight">Appointments</h2>
          <p className="text-[#9a884c] text-sm tracking-wide">Manage your clinic schedule</p>
        </div>
        <button className="bg-[#edbc1d] hover:bg-[#d4a81a] text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-[#edbc1d]/20 hover:shadow-[#edbc1d]/40">
          <Plus size={18} />
          New Booking
        </button>
      </div>

      {/* Calendar Container */}
      <div className="bg-white border border-[#e7e2cf] rounded-2xl shadow-sm flex-1 flex flex-col overflow-hidden">
        
        {/* Calendar Toolbar */}
        <div className="px-4 py-3 border-b border-[#f3f0e7] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
                <h3 className="font-serif text-xl font-bold text-[#1b180d] min-w-[200px]">{monthYearString}</h3>
                <div className="flex items-center gap-1">
                    <button onClick={handlePrevMonth} className="p-1 hover:bg-[#f3f0e7] rounded-lg text-[#9a884c] hover:text-[#1b180d] transition-colors"><ChevronLeft size={20} /></button>
                    <button onClick={handleNextMonth} className="p-1 hover:bg-[#f3f0e7] rounded-lg text-[#9a884c] hover:text-[#1b180d] transition-colors"><ChevronRight size={20} /></button>
                </div>
            </div>
            <div className="flex gap-2">
                 <button className="px-4 py-2 bg-[#1b180d] text-white text-xs font-bold rounded-lg tracking-wide uppercase">Month</button>
                 <button className="px-4 py-2 text-[#9a884c] hover:bg-[#f3f0e7] text-xs font-bold rounded-lg tracking-wide uppercase transition-colors">Week</button>
                 <button className="px-4 py-2 text-[#9a884c] hover:bg-[#f3f0e7] text-xs font-bold rounded-lg tracking-wide uppercase transition-colors">Day</button>
            </div>
        </div>

        {/* Calendar Grid Header */}
        <div className="grid grid-cols-7 border-b border-[#e7e2cf] bg-[#fcfbf8] shrink-0 pr-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="py-3 text-center text-xs font-bold text-[#9a884c] uppercase tracking-widest">
                    {d}
                </div>
            ))}
        </div>

        {/* Calendar Grid Body - SCROLLABLE */}
        <div className="grid grid-cols-7 flex-1 divide-x divide-y divide-[#f3f0e7] overflow-y-auto custom-scrollbar">
            {calendarDays.map((day, i) => {
                const isToday = day === new Date().getDate() 
                            && currentDate.getMonth() === new Date().getMonth() 
                            && currentDate.getFullYear() === new Date().getFullYear();
                
                const hasApps = typeof day === 'number' && day && appointments[day];
                
                return (
                    <div key={i} className={`p-1 md:p-1 lg:p-2 relative group min-h-[90px] md:min-h-[100px] hover:bg-[#fcfbf8] transition-colors flex flex-col ${!day ? 'bg-[#fcfbf8]/50' : 'bg-white'}`}>
                       {/* Date Number */}
                       <div className="flex justify-between items-start mb-1 md:mb-2 shrink-0">
                           {day ? (
                               <span className={`text-xs md:text-sm font-bold size-6 md:size-7 flex items-center justify-center rounded-full ${isToday ? 'bg-[#edbc1d] text-white shadow-md shadow-[#edbc1d]/30' : 'text-[#9a884c] group-hover:text-[#1b180d]'}`}>
                                   {day}
                               </span>
                           ) : <span></span>}
                           
                           {day ? <button className="opacity-0 group-hover:opacity-100 p-1 text-[#e7e2cf] hover:text-[#edbc1d] transition-all"><Plus size={14} /></button> : null}
                       </div>

                       {/* Appointments */}
                       <div className="flex flex-col gap-1 md:gap-1.5 overflow-y-auto max-h-[60px] md:max-h-[85px] custom-scrollbar pr-1">
                            {hasApps && hasApps.map((app: Appointment, idx: number) => (
                                <div 
                                    key={idx} 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedAppointment({ ...app, date: `Oct ${day}, 2023` });
                                    }}
                                    className={`text-[10px] p-2 rounded-md border flex items-center gap-2 cursor-pointer transition-all hover:shadow-md
                                    ${app.status === 'confirmed' 
                                        ? 'bg-primary text-white border-primary shadow-md hover:shadow-lg' 
                                        : 'bg-cream-sidebar text-text-accent border-border-light hover:border-text-accent'}
                                `}>
                                    <div className={`size-1.5 shrink-0 rounded-full ${app.status === 'confirmed' ? 'bg-white' : 'bg-primary'}`}></div>
                                    <span className="font-bold truncate hidden xl:inline">{app.time}</span>
                                    <span className="truncate flex-1 font-medium">{app.name}</span>
                                </div>
                            ))}
                       </div>
                    </div>
                );
            })}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedAppointment && (
          <div 
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedAppointment(null)}
          >
              <div 
                className="bg-white rounded-2xl shadow-2xl border border-[#e7e2cf] w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                  {/* Modal Header */}
                  <div className="bg-[#fcfbf8] px-6 py-4 border-b border-[#e7e2cf] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full bg-[#f3f0e7] flex items-center justify-center text-[#9a884c]">
                                <User size={20} />
                          </div>
                          <div>
                              <h3 className="font-bold text-[#1b180d]">{selectedAppointment.name}</h3>
                              <p className="text-xs text-[#9a884c] uppercase tracking-wide">Patient</p>
                          </div>
                      </div>
                      <button 
                        onClick={() => setSelectedAppointment(null)}
                        className="text-[#9a884c] hover:text-[#1b180d] transition-colors"
                      >
                          <X size={20} />
                      </button>
                  </div>

                  {/* Modal Body */}
                  <div className="p-6 space-y-6">
                      <div className="flex justify-between items-start">
                          <div>
                              <p className="text-xs font-bold text-[#9a884c] uppercase tracking-widest mb-1">Treatment</p>
                              <p className="text-xl font-serif font-bold text-[#1b180d]">{selectedAppointment.type}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${
                                selectedAppointment.status === 'confirmed' 
                                ? 'bg-primary text-white border-primary' 
                                : 'bg-cream-sidebar text-text-accent border-border-light'
                          }`}>
                              {selectedAppointment.status}
                          </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-[#f8f5ee] rounded-xl border border-[#e7e2cf]">
                               <div className="flex items-center gap-2 text-[#9a884c] mb-1">
                                    <Clock size={14} />
                                    <span className="text-[10px] font-bold uppercase">Time</span>
                               </div>
                               <p className="font-bold text-[#1b180d]">{selectedAppointment.time}</p>
                               <p className="text-xs text-[#9a884c]">{selectedAppointment.duration}</p>
                          </div>
                          <div className="p-3 bg-[#f8f5ee] rounded-xl border border-[#e7e2cf]">
                               <div className="flex items-center gap-2 text-[#9a884c] mb-1">
                                    <User size={14} />
                                    <span className="text-[10px] font-bold uppercase">Doctor</span>
                               </div>
                               <p className="font-bold text-[#1b180d]">{selectedAppointment.doctor}</p>
                               <p className="text-xs text-[#9a884c]">Specialist</p>
                          </div>
                      </div>

                      <div className="space-y-3 pt-2 text-sm text-[#555]">
                          <div className="flex items-start gap-3">
                              <MapPin size={16} className="text-[#edbc1d] mt-0.5" />
                              <p>Room 302, LuxeAura Clinic, Bangkok</p>
                          </div>
                          <div className="flex items-start gap-3">
                              <Phone size={16} className="text-[#edbc1d] mt-0.5" />
                              <p>+66 89 123 4567</p>
                          </div>
                      </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="p-4 bg-[#fcfbf8] border-t border-[#e7e2cf] flex gap-3">
                      <button className="flex-1 py-2.5 border border-[#e7e2cf] rounded-xl text-xs font-bold uppercase tracking-widest text-[#1b180d] hover:bg-white transition-colors">
                          Reschedule
                      </button>
                      <button className="flex-1 py-2.5 bg-[#edbc1d] rounded-xl text-xs font-bold uppercase tracking-widest text-white hover:bg-[#d4a81a] transition-colors shadow-lg shadow-[#edbc1d]/20">
                          View Profile
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
}
