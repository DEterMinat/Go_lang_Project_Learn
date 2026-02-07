'use client';

import { useState } from 'react';
import { Bell, Info, AlertTriangle, CheckCircle } from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: 'Low Stock Alert',
    message: 'Juvederm Voluma XC is running low (2 left).',
    type: 'warning',
    time: '10 mins ago',
    read: false,
  },
  {
    id: 2,
    title: 'New Appointment',
    message: 'Pimchanok S. booked for HIFU Lifting.',
    type: 'success',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 3,
    title: 'System Update',
    message: 'Dashboard features have been updated successfully.',
    type: 'info',
    time: '2 hours ago',
    read: true,
  },
];

export default function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="size-10 flex items-center justify-center rounded-xl bg-white border border-[#e7e2cf] text-[#1b180d] hover:border-[#edbc1d] hover:text-[#edbc1d] transition-all relative shadow-sm"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full animate-pulse border border-white"></span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 top-12 w-80 bg-white border border-[#e7e2cf] rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-4 border-b border-[#f3f0e7] flex items-center justify-between bg-[#fcfbf8]">
              <h3 className="font-serif text-[#1b180d] font-bold">Notifications</h3>
              <button onClick={clearAll} className="text-[10px] font-bold text-[#9a884c] hover:text-[#edbc1d] uppercase tracking-wider">
                Clear All
              </button>
            </div>

            {/* List */}
            <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-[#9a884c]">
                  <p className="text-xs">No new notifications</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div 
                    key={n.id} 
                    onClick={() => markAsRead(n.id)}
                    className={`p-4 border-b border-[#f3f0e7] hover:bg-[#fcfbf8] transition-colors cursor-pointer flex gap-3 ${!n.read ? 'bg-[#fcfbf8]/50' : ''}`}
                  >
                    <div className={`mt-0.5 size-8 rounded-full flex items-center justify-center shrink-0 border 
                      ${n.type === 'warning' ? 'bg-orange-50 border-orange-100 text-orange-500' : 
                        n.type === 'success' ? 'bg-green-50 border-green-100 text-green-500' : 
                        'bg-blue-50 border-blue-100 text-blue-500'}`}>
                      {n.type === 'warning' ? <AlertTriangle size={14} /> : 
                       n.type === 'success' ? <CheckCircle size={14} /> : 
                       <Info size={14} />}
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-0.5">
                         <p className={`text-sm font-bold ${!n.read ? 'text-[#1b180d]' : 'text-[#1b180d]/70'}`}>{n.title}</p>
                         {!n.read && <span className="size-1.5 bg-[#edbc1d] rounded-full mt-1.5"></span>}
                      </div>
                      <p className="text-xs text-[#555] leading-relaxed mb-1.5">{n.message}</p>
                      <p className="text-[10px] text-[#9a884c] font-medium">{n.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-2 bg-[#fcfbf8] border-t border-[#f3f0e7] text-center">
               <button className="text-[10px] font-bold text-[#1b180d] hover:text-[#edbc1d] w-full py-1">View All Activity</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
