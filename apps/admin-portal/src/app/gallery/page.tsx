import AIChatWidget from "@/components/features/AIChatWidget";
import Image from "next/image";
import { ScanFace, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#Fcfbf9] text-[#1a1a1a] font-sans">
       <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 text-center overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0">
            <Image
            src="/images/hero-interior.png"
            alt="Clinic Ambience"
            fill
            className="object-cover opacity-10"
            priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#Fcfbf9] via-[#Fcfbf9]/80 to-[#Fcfbf9]"></div>
         </div>

         <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f3f0e7] text-[#8c7355] text-xs font-semibold tracking-wider uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
               <ScanFace size={14} className="text-[#8c7355]" />
               Real Results
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-[#1a1a1a] animate-in fade-in slide-in-from-bottom-6 duration-700">
               Transformations
            </h1>
            <p className="text-lg text-[#666] max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
               Witness the artistry of our specialists. Real patient journeys, showing the subtle yet profound impact of precision aesthetic care.
            </p>
         </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 px-6 max-w-7xl mx-auto mb-20">
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Facial Sculpting", desc: "Precision jawline and cheek enhancement.", img: "/images/gallery-facial.png" },
              { title: "Skin Rejuvenation", desc: "MD-glass skin results after laser therapy.", img: "/images/gallery-skin.png" },
              { title: "IV Drip Lounge", desc: "Luxury wellness and hydration sessions.", img: "/images/gallery-iv.png" },
              { title: "Anti-Aging Center", desc: "Regenerative protocols for timeless beauty.", img: "/images/gallery-antiaging.png" },
              { title: "Laser Precision", desc: "Advanced hair removal and pigment correction.", img: "/images/gallery-laser.png" },
              { title: "Lip Artistry", desc: "Natural-looking volume and lip contouring.", img: "/images/gallery-lips.png" }
            ].map((item, i) => (
               <div key={i} className="group relative break-inside-avoid">
                  <div className="relative overflow-hidden rounded-2xl bg-[#e8e4dc] aspect-[4/5] shadow-md hover:shadow-2xl transition-all duration-500">
                     <Image 
                        src={item.img} 
                        alt={item.title} 
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     
                     {/* Overlay */}
                     <div className="absolute inset-0 bg-[#1a1a1a]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-8 text-center">
                        <h3 className="text-2xl font-serif mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                        <p className="text-white/70 text-sm mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.desc}</p>
                        <button className="flex items-center gap-2 px-6 py-2 border border-white/30 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#d4af37] hover:border-[#d4af37] transition-all translate-y-4 group-hover:translate-y-0 duration-500 delay-100">
                           <span>View Case Study</span>
                           <ArrowRight size={14} />
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white pt-20 pb-10 px-6">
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
