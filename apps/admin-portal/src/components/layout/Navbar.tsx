'use client';

import { useState } from 'react';
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-[1000] bg-[#Fcfbf9]/90 backdrop-blur-md border-b border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-2xl font-serif font-bold text-text-dark tracking-tight flex items-center gap-1">
             LUXE <span className="text-primary italic">CLINIC</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4a4a4a]">
          <Link href="/" className="hover:text-primary transition-colors cursor-pointer font-bold">Home</Link>
          <Link href="/doctors" className="hover:text-primary transition-colors cursor-pointer font-bold">Doctors</Link>
          <Link href="/treatments" className="hover:text-primary transition-colors cursor-pointer font-bold">Treatments</Link>
          <Link href="/gallery" className="hover:text-primary transition-colors cursor-pointer font-bold">Results</Link>
          <Link href="/contact" className="hover:text-primary transition-colors cursor-pointer font-bold">Contact</Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => window.location.href = '/dashboard'}
            className="px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-full hover:bg-[#d4a81a] transition-all cursor-pointer z-50 relative shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:translate-y-0"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
            <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-[#1a1a1a] hover:bg-black/5 rounded-lg transition-colors"
            >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#Fcfbf9] border-b border-[#e5e7eb] shadow-xl animate-in slide-in-from-top-5 duration-200">
            <div className="flex flex-col p-6 space-y-4 text-sm font-medium text-[#4a4a4a]">
                <Link href="/" className="py-2 hover:text-[#8c7355] transition-colors border-b border-black/5" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                <Link href="/doctors" className="py-2 hover:text-[#8c7355] transition-colors border-b border-black/5" onClick={() => setIsMobileMenuOpen(false)}>Doctors</Link>
                <Link href="/treatments" className="py-2 hover:text-[#8c7355] transition-colors border-b border-black/5" onClick={() => setIsMobileMenuOpen(false)}>Treatments</Link>
                <Link href="/gallery" className="py-2 hover:text-[#8c7355] transition-colors border-b border-black/5" onClick={() => setIsMobileMenuOpen(false)}>Results</Link>
                <Link href="/contact" className="py-2 hover:text-[#8c7355] transition-colors border-b border-black/5" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                <button 
                    onClick={() => { window.location.href = '/dashboard'; setIsMobileMenuOpen(false); }}
                    className="w-full py-3 mt-2 bg-[#1a1a1a] text-white rounded-xl font-bold text-center"
                >
                    Sign In
                </button>
            </div>
        </div>
      )}
    </nav>
  );
}
