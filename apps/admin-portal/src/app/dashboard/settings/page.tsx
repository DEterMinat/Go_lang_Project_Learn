"use client";

import { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Smartphone, 
  Check, 
  ChevronRight,
  Camera,
  Lock,
  Moon,
  Sun
} from 'lucide-react';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');

    const menuItems = [
        { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
        { id: 'security', label: 'Security', icon: <Shield size={18} /> },
        { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
    ];

    return (
        <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex flex-col gap-1">
                <h2 className="font-serif text-3xl font-bold text-[#1b180d] tracking-tight">Settings</h2>
                <p className="text-[#9a884c] text-sm font-medium tracking-wide">Manage your account and system preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-3 bg-white border border-[#e7e2cf] rounded-2xl p-2 shadow-sm sticky top-24">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center justify-between p-4 rounded-xl text-sm font-bold transition-all duration-300 ${
                                activeTab === item.id 
                                ? 'bg-[#1b180d] text-white shadow-lg' 
                                : 'text-[#1b180d] hover:bg-[#f8f5ee] hover:text-[#edbc1d]'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                {item.icon}
                                <span>{item.label}</span>
                            </div>
                            {activeTab === item.id && <ChevronRight size={16} className="text-[#edbc1d]" />}
                        </button>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-9 space-y-6">
                    
                    {/* PROFILE TAB */}
                    {activeTab === 'profile' && (
                        <div className="bg-white border border-[#e7e2cf] rounded-3xl p-8 shadow-xl animate-in fade-in zoom-in-95 duration-300">
                            <h3 className="font-serif text-xl font-bold text-[#1b180d] mb-6 flex items-center gap-2">
                                <User className="text-[#edbc1d]" size={24} />
                                Public Profile
                            </h3>
                            
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                {/* Avatar */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="size-32 rounded-full bg-[#f8f5ee] border-4 border-[#e7e2cf] flex items-center justify-center relative group cursor-pointer overflow-hidden">
                                        <div className="text-2xl font-bold text-[#edbc1d]">AS</div>
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="text-white" size={24} />
                                        </div>
                                    </div>
                                    <button className="text-xs font-bold text-[#edbc1d] uppercase tracking-widest hover:text-[#d4a81a]">Change Photo</button>
                                </div>

                                {/* Form */}
                                <div className="flex-1 w-full space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">First Name</label>
                                            <input type="text" defaultValue="Aria" className="w-full bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] transition-colors font-medium" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Last Name</label>
                                            <input type="text" defaultValue="Somdet" className="w-full bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] transition-colors font-medium" />
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Professional Title</label>
                                        <input type="text" defaultValue="Senior Administrator" className="w-full bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] transition-colors font-medium" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Bio</label>
                                        <textarea rows={4} className="w-full bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] transition-colors font-medium resize-none" defaultValue="Specializing in clinic operations and patient experience management."></textarea>
                                    </div>

                                    <div className="pt-4 flex justify-end">
                                        <button className="px-8 py-3 bg-[#1b180d] text-white rounded-xl font-bold hover:bg-[#333] transition-colors shadow-lg active:scale-95 transform">
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* NOTIFICATIONS TAB */}
                    {activeTab === 'notifications' && (
                        <div className="bg-white border border-[#e7e2cf] rounded-3xl p-8 shadow-xl animate-in fade-in zoom-in-95 duration-300">
                             <h3 className="font-serif text-xl font-bold text-[#1b180d] mb-6 flex items-center gap-2">
                                <Bell className="text-[#edbc1d]" size={24} />
                                Notification Preferences
                            </h3>
                            
                            <div className="space-y-6 divide-y divide-[#f3f0e7]">
                                {[
                                    { title: 'Email Notifications', desc: 'Receive daily summaries and critical alerts via email.' },
                                    { title: 'Push Notifications', desc: 'Get real-time updates on appointments and messages.' },
                                    { title: 'SMS Alerts', desc: 'Receive urgent reminders for inventory low stock.' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                                        <div>
                                            <p className="font-bold text-[#1b180d]">{item.title}</p>
                                            <p className="text-sm text-[#9a884c] mt-1">{item.desc}</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" defaultChecked={i !== 2} className="sr-only peer" />
                                            <div className="w-11 h-6 bg-[#e7e2cf] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#edbc1d]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#edbc1d]"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* SECURITY TAB */}
                    {activeTab === 'security' && (
                        <div className="bg-white border border-[#e7e2cf] rounded-3xl p-8 shadow-xl animate-in fade-in zoom-in-95 duration-300">
                            <h3 className="font-serif text-xl font-bold text-[#1b180d] mb-6 flex items-center gap-2">
                                <Shield className="text-[#edbc1d]" size={24} />
                                Security Settings
                            </h3>
                            
                            <div className="space-y-6">
                                <div className="p-4 bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl flex items-start gap-4">
                                    <div className="p-2 bg-[#edbc1d]/10 rounded-full text-[#edbc1d]">
                                        <Lock size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-[#1b180d]">Change Password</h4>
                                        <p className="text-xs text-[#9a884c] mb-3">Ensure your account uses a strong, unique password.</p>
                                        <button className="text-xs font-bold bg-white border border-[#e7e2cf] px-3 py-1.5 rounded-lg text-[#1b180d] hover:border-[#edbc1d] transition-colors">Update Password</button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-[#edbc1d]/10 rounded-full text-[#edbc1d]">
                                            <Smartphone size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#1b180d]">Two-Factor Authentication</h4>
                                            <p className="text-xs text-[#9a884c]">Add an extra layer of security to your account.</p>
                                        </div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" />
                                        <div className="w-11 h-6 bg-[#e7e2cf] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#edbc1d]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#edbc1d]"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {/* APPEARANCE TAB */}
                    {activeTab === 'appearance' && (
                         <div className="bg-white border border-[#e7e2cf] rounded-3xl p-8 shadow-xl animate-in fade-in zoom-in-95 duration-300">
                            <h3 className="font-serif text-xl font-bold text-[#1b180d] mb-6 flex items-center gap-2">
                                <Palette className="text-[#edbc1d]" size={24} />
                                Appearance
                            </h3>

                             <div className="space-y-6">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c] mb-3 block">Theme Preference</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        <button className="flex flex-col items-center gap-2 p-4 border-2 border-[#edbc1d] bg-[#fcfbf8] rounded-xl relative">
                                            <Sun size={24} className="text-[#1b180d]" />
                                            <span className="text-xs font-bold text-[#1b180d]">Light</span>
                                            <div className="absolute top-2 right-2 text-[#edbc1d]"><Check size={14} /></div>
                                        </button>
                                        <button className="flex flex-col items-center gap-2 p-4 border border-[#e7e2cf] bg-white rounded-xl hover:border-[#edbc1d]/50 transition-colors opacity-50 cursor-not-allowed">
                                            <Moon size={24} className="text-[#1b180d]" />
                                            <span className="text-xs font-bold text-[#1b180d]">Dark</span>
                                        </button>
                                         <button className="flex flex-col items-center gap-2 p-4 border border-[#e7e2cf] bg-white rounded-xl hover:border-[#edbc1d]/50 transition-colors opacity-50 cursor-not-allowed">
                                            <Smartphone size={24} className="text-[#1b180d]" />
                                            <span className="text-xs font-bold text-[#1b180d]">System</span>
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-[#9a884c] mt-2 italic">* Dark mode is coming soon.</p>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Language</label>
                                    <div className="relative">
                                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a884c]" size={18} />
                                        <select className="w-full bg-[#fcfbf8] border border-[#e7e2cf] rounded-xl pl-11 pr-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] font-medium appearance-none">
                                            <option>English (US)</option>
                                            <option>Thai (ไทย)</option>
                                            <option>Chinese (中文)</option>
                                        </select>
                                    </div>
                                </div>
                             </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
