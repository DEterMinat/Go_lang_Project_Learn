
import AIChatWidget from "@/components/features/AIChatWidget";
import { CheckCircle2, Sparkles, Zap, ArrowRight } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";

export default function TreatmentsPage() {
  return (
    <main className="min-h-screen bg-[#Fcfbf9] text-[#1a1a1a] font-sans">
      <Navbar />

      {/* Header */}
      <section className="relative pt-40 pb-20 px-6 text-center bg-[#f8f5ee] overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero-interior.png" 
            alt="Background" 
            fill
            className="object-cover opacity-5"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f8f5ee] via-transparent to-[#f8f5ee]"></div>
         </div>

         <div className="relative z-10">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#8c7355] text-xs font-semibold tracking-wider uppercase mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#8c7355]"></span>
              Menu of Services
           </div>
           <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-[#1a1a1a]">Signature Treatments</h1>
           <p className="text-lg text-[#666] max-w-2xl mx-auto">
              Discover our curated menu of advanced aesthetic procedures, designed to deliver natural, timeless results.
           </p>
         </div>
      </section>

      {/* Treatment Categories */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-32">
         {/* Category 1 */}
         <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 space-y-6">
               <div className="flex items-center gap-2 text-[#8c7355] text-xs font-bold tracking-[0.2em] uppercase">
                  <Zap size={16} />
                  <span>Non-Surgical</span>
               </div>
               <h2 className="text-4xl font-serif font-bold text-[#1a1a1a]">Facial Contouring</h2>
               <p className="text-[#666] leading-relaxed text-lg">
                  Sculpt and define your features without surgery. Our specialized techniques enhance your natural structure using premium fillers and energy-based devices.
               </p>
               <ul className="space-y-4 pt-4">
                  {['Ultraformer III (HIFU)', 'Jawline Sculpting', 'Cheek Enhancement'].map(item => (
                     <li key={item} className="flex items-center gap-3 text-sm font-bold border-b border-[#e5e7eb] pb-3 text-[#1a1a1a]">
                        <CheckCircle2 className="w-5 h-5 text-[#8c7355]" />
                        {item}
                     </li>
                  ))}
               </ul>
               <button className="mt-8 group flex items-center gap-2 px-8 py-3 border border-[#1a1a1a] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#1a1a1a] hover:text-white transition-all">
                  <span>Explore Facial</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
            <div className="order-1 md:order-2 relative aspect-[4/3] bg-[#e8e4dc] rounded-3xl overflow-hidden shadow-2xl skew-y-3 hover:skew-y-0 transition-all duration-700">
               <Image 
                  src="/images/hero-interior.png"
                  alt="Facial Contouring"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-br from-[#8c7355]/20 to-transparent flex items-center justify-center pointer-events-none">
               </div>
            </div>
         </div>

         <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="relative aspect-[4/3] bg-[#e8e4dc] rounded-3xl overflow-hidden shadow-2xl -skew-y-3 hover:skew-y-0 transition-all duration-700">
               <Image 
                  src="/images/hero-interior.png"
                  alt="Skin Health"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-bl from-[#8c7355]/20 to-transparent flex items-center justify-center pointer-events-none">
               </div>
            </div>
            <div className="space-y-6">
               <div className="flex items-center gap-2 text-[#8c7355] text-xs font-bold tracking-[0.2em] uppercase">
                  <Sparkles size={16} />
                  <span>Skin Health</span>
               </div>
               <h2 className="text-4xl font-serif font-bold text-[#1a1a1a]">Advanced Rejuvenation</h2>
               <p className="text-[#666] leading-relaxed text-lg">
                  Restore your skin&apos;s youthful vitality. From laser resurfacing to vitamin infusions, we target texture, tone, and radiance at the cellular level.
               </p>
               <ul className="space-y-4 pt-4">
                  {['Pico Laser', 'Skin Boosters', 'IV Drip Therapy'].map(item => (
                     <li key={item} className="flex items-center gap-3 text-sm font-bold border-b border-[#e5e7eb] pb-3 text-[#1a1a1a]">
                        <CheckCircle2 className="w-5 h-5 text-[#8c7355]" />
                        {item}
                     </li>
                  ))}
               </ul>
               <button className="mt-8 group flex items-center gap-2 px-8 py-3 border border-[#1a1a1a] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#1a1a1a] hover:text-white transition-all">
                  <span>Explore Skin</span>
                   <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white pt-20 pb-10 px-6 border-t border-white/5">
         <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
            <div className="md:col-span-1">
               <h3 className="text-2xl font-serif font-bold mb-6">LUXE CLINIC</h3>
               <p className="text-white/60 text-sm leading-relaxed mb-6">
                 The world&apos;s leading destination for luxury aesthetic medical procedures and wellness treatments.
               </p>
            </div>
         </div>
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-bold tracking-widest uppercase">
            <p>© 2024 LUXE CLINIC. All rights reserved.</p>
         </div>
      </footer>

      <AIChatWidget />
    </main>
  );
}
