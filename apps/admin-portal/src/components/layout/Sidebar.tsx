import Link from "next/link";
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Package, 
  BarChart2, 
  Settings, 
  LogOut,
  Flower2 // Spa icon replacement
} from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-72 bg-[#fcfbf8] border-r border-[#e7e2cf] flex flex-col sticky top-0 h-screen text-[#1b180d] transition-colors duration-300">
      <div className="p-8 pb-24 flex flex-col h-full">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-[#edbc1d] size-10 rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#edbc1d]/20">
            <Flower2 size={24} />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight text-[#1b180d]">LuxeAura</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9a884c] font-bold">Bangkok Clinic</p>
          </div>
        </div>

        {/* User Profile Snippet */}
        <div className="mb-8 p-4 bg-white rounded-2xl border border-[#e7e2cf] flex items-center gap-3 shadow-sm">
           <div className="size-10 rounded-full bg-[#f8f5ee] flex items-center justify-center text-[#edbc1d] font-bold border border-[#edbc1d]/20">
             AS
           </div>
           <div className="overflow-hidden">
             <p className="text-sm font-bold truncate text-[#1b180d] ">Aria Somdet</p>
             <p className="text-[10px] text-[#9a884c] uppercase tracking-wider">Administrator</p>
           </div>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-2 flex-1">
          <SidebarItem href="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <SidebarItem href="/dashboard/appointments" icon={<Calendar size={20} />} label="Appointments" />
          <SidebarItem href="/dashboard/patients" icon={<Users size={20} />} label="Patients" />
          <SidebarItem href="/dashboard/inventory" icon={<Package size={20} />} label="Inventory" />
          <SidebarItem href="/dashboard/analytics" icon={<BarChart2 size={20} />} label="Analytics" />
        </nav>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-[#e7e2cf] space-y-2">
          <SidebarItem href="/dashboard/settings" icon={<Settings size={20} />} label="Settings" />
          <Link href="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-red-500 hover:bg-red-50 hover:text-red-600">
             <LogOut size={20} />
             <span className="text-sm">Sign Out</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

function SidebarItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-[#1b180d]/60 hover:text-[#edbc1d] hover:bg-[#edbc1d]/10 group">
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-sm tracking-wide">{label}</span>
    </Link>
  );
}
