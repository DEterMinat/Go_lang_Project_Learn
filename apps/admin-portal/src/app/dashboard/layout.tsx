import Sidebar from "@/components/layout/Sidebar";
import Notifications from "@/components/features/Notifications";
import CurrentDate from "@/components/features/CurrentDate";
import { Search } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#fcfbf8] text-[#1b180d] transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-x-hidden relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#f8f5ee] to-transparent pointer-events-none z-0"></div>
        
        {/* Top Navigation Bar */}
        <header className="h-20 border-b border-[#e7e2cf] bg-white/80 backdrop-blur-md sticky top-0 z-30 px-8 flex items-center justify-between relative">
          <div className="flex items-center gap-6 w-full max-w-xl">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a884c] group-focus-within:text-[#edbc1d] transition-colors" size={20} />
              <input 
                className="w-full bg-[#f8f5ee] border border-[#e7e2cf] rounded-xl py-2.5 pl-11 pr-4 focus:border-[#edbc1d] focus:ring-1 focus:ring-[#edbc1d] text-sm text-[#1b180d] placeholder:text-[#9a884c]/50 outline-none transition-all" 
                placeholder="Search patients, records, or treatments..." 
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Notifications />
            <div className="h-8 w-[1px] bg-[#e7e2cf] mx-2"></div>
            <CurrentDate />
          </div>
        </header>
        
        {/* Page Content */}
        <div className="p-8 max-w-[1600px] w-full mx-auto space-y-8 relative">
            {children}
        </div>
      </main>
    </div>
  );
}
