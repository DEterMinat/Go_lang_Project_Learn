import Link from "next/link";
import Image from "next/image";
import AIChatWidget from "@/components/features/AIChatWidget";
import Navbar from "@/components/layout/Navbar";
import { ScanFace, Sparkles, Droplets, Flower2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background-light text-text-dark font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#edbc1d]"></span>
              World Class Aesthetic Center
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] text-text-dark">
              The Gold Standard <br/>
              <span className="italic text-primary drop-shadow-sm">of Beauty</span>
            </h1>
            <p className="text-lg text-[#666] max-w-lg leading-relaxed">
              Experience the pinnacle of aesthetic medicine where artistry meets innovation. 
              Personalized treatments curated for your timeless beauty.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/login" className="px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-[#d4a81a] hover:scale-105 transition-all shadow-lg shadow-primary/30 flex items-center gap-2">
                Start Your Journey <span className="text-xl">→</span>
              </Link>
              <Link href="/treatments" className="px-8 py-4 bg-white border border-primary/30 text-primary rounded-full font-bold hover:bg-cream-sidebar transition-all hovering:border-primary">
                View Treatments
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-primary/20">
              <div>
                <div className="text-3xl font-serif text-primary font-bold">15k+</div>
                <div className="text-sm text-text-accent mt-1 font-medium tracking-wide">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-primary font-bold">98%</div>
                <div className="text-sm text-text-accent mt-1 font-medium tracking-wide">Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-primary font-bold">12+</div>
                <div className="text-sm text-text-accent mt-1 font-medium tracking-wide">Specialists</div>
              </div>
            </div>
          </div>
          
          <div className="relative h-[600px] rounded-[2rem] overflow-hidden shadow-2xl animate-in slide-in-from-right duration-700 bg-[#e8e4dc]">
            {/* Placeholder for Hero Image */}
             <Image 
               src="/images/hero-interior.png" 
               alt="LuxeAura Clinic Interior" 
               fill 
               className="object-cover transition-transform duration-1000 group-hover:scale-105"
               sizes="(max-width: 768px) 100vw, 50vw"
               priority
               unoptimized
             /> 
            
            {/* Floating Card */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-xl border border-primary/20">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    ★
                  </div>
                  <div>
                    <div className="font-serif text-lg text-text-dark font-bold">Top Rated Clinic 2024</div>
                    <div className="text-sm text-text-accent font-medium">Voted by Vogue Thailand</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-white relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cream-sidebar/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cream-sidebar/50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4 border border-primary/20">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                Our Expertise
             </div>
            <h2 className="text-4xl md:text-5xl font-serif text-text-dark mb-6">Elite Treatments</h2>
            <p className="text-[#666] max-w-2xl mx-auto text-lg">
               Curated interventions designed to enhance your natural beauty with precision and care.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             {[
               { 
                 Icon: ScanFace, 
                 title: "Facial Contouring", 
                 desc: "Non-surgical precision sculpting using premium fillers and neuromodulators.",
                 link: "/treatments"
               },
               { 
                 Icon: Sparkles, 
                 title: "Skin Rejuvenation", 
                 desc: "Advanced laser and chemical therapies to restore youthful radiance.",
                 link: "/treatments"
               },
               { 
                 Icon: Droplets, 
                 title: "IV Drip Therapy", 
                 desc: "Bespoke vitamin infusions for cellular health and glowing skin.",
                 link: "/treatments"
               },
               { 
                 Icon: Flower2, 
                 title: "Anti-Aging", 
                 desc: "Holistic protocols involving stem cells and regenerative medicine.",
                 link: "/treatments"
               },
             ].map((service, i) => (
               <Link href={service.link} key={i} className="group relative p-8 rounded-[2rem] bg-background-light hover:bg-white border border-transparent hover:border-[#e7e2cf] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 ease-out text-center flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-primary/20 group-hover:border-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 shadow-md group-hover:shadow-[0_0_20px_#edbc1d] relative overflow-hidden">
                     <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                     <service.Icon strokeWidth={1.5} size={32} className="text-primary relative z-10" />
                  </div>
                  <h3 className="text-xl font-serif mb-3 text-text-dark group-hover:text-text-accent transition-colors">{service.title}</h3>
                  <p className="text-[#666] text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
                  
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                     Discover More
                  </span>
               </Link>
             ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto rounded-3xl p-12 md:p-20 bg-gradient-to-br from-[#d4af37] via-[#f2e2a0] to-[#d4af37] text-text-dark shadow-2xl relative overflow-hidden">
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                 <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined">workspace_premium</span>
                    <span className="text-xs font-bold tracking-widest uppercase">Exclusive Access</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">The Gold Circle Membership</h2>
                 <p className="text-lg font-medium opacity-80">Unlock priority bookings, members-only pricing, and private concierge aesthetic care tailored to you.</p>
              </div>
              <div className="text-center">
                 <Link href="/login" className="inline-block px-10 py-5 bg-background-dark text-white rounded-xl font-bold text-lg hover:bg-black hover:scale-105 transition-all shadow-xl">
                    Join The Circle
                 </Link>
                 <p className="mt-4 text-xs font-bold uppercase tracking-widest opacity-60">Starting from $99/month</p>
              </div>
           </div>
           
           {/* Abstract Background Decoration */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background-dark text-white pt-20 pb-10 px-6">
         <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
            <div className="md:col-span-1">
               <h3 className="text-2xl font-serif font-bold mb-6">LUXE CLINIC</h3>
               <p className="text-white/60 text-sm leading-relaxed mb-6">
                 The world&apos;s leading destination for luxury aesthetic medical procedures and wellness treatments.
               </p>
               <div className="flex gap-4 opacity-60">
                  <span className="material-symbols-outlined cursor-pointer hover:text-[#d4af37]">public</span>
                  <span className="material-symbols-outlined cursor-pointer hover:text-[#d4af37]">share</span>
                  <span className="material-symbols-outlined cursor-pointer hover:text-[#d4af37]">favorite</span>
               </div>
            </div>
            
            <div>
               <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-[#d4af37]">Services</h4>
               <ul className="space-y-4 text-sm text-white/60">
                 <li className="hover:text-white cursor-pointer">Facial Sculpting</li>
                 <li className="hover:text-white cursor-pointer">Skin Rejuvenation</li>
                 <li className="hover:text-white cursor-pointer">Body Contouring</li>
                 <li className="hover:text-white cursor-pointer">IV Hydration</li>
               </ul>
            </div>
            
            <div>
               <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-[#d4af37]">Contact</h4>
               <ul className="space-y-4 text-sm text-white/60">
                 <li className="flex items-center gap-2"><span className="material-symbols-outlined text-xs">location_on</span> 5th Ave, New York</li>
                 <li className="flex items-center gap-2"><span className="material-symbols-outlined text-xs">call</span> +1 (800) LUXE-AESTH</li>
                 <li className="flex items-center gap-2"><span className="material-symbols-outlined text-xs">mail</span> concierge@luxeaura.com</li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-bold tracking-widest uppercase">
            <p>© 2024 LUXE CLINIC. All rights reserved.</p>
            <div className="flex gap-8">
               <span>Privacy Policy</span>
               <span>Terms of Service</span>
            </div>
         </div>
      </footer>

      {/* RAG Chat Widget */}
      <AIChatWidget />
    </main>
  );
}
