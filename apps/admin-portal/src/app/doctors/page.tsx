import Link from "next/link";
import AIChatWidget from "@/components/features/AIChatWidget";
import { Stethoscope, Award, ArrowRight } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";

export default function DoctorsPage() {
  return (
    <main className="min-h-screen bg-[#Fcfbf9] text-[#1a1a1a] font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 text-center px-6 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-interior.png"
            alt="Clinic Interior"
            fill
            className="object-cover opacity-10"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#Fcfbf9] via-[#Fcfbf9]/90 to-[#Fcfbf9]"></div>
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f3f0e7] text-[#8c7355] text-xs font-semibold tracking-wider uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
             <Stethoscope size={14} className="text-[#8c7355]" />
             <span>Our Experts</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-[#1a1a1a] animate-in fade-in slide-in-from-bottom-6 duration-700">
            World-Class <span className="italic text-[#8c7355]">Specialists</span>
          </h1>
          <p className="text-lg text-[#666] max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
             Curators of beauty. Architects of confidence. Meet the elite team dedicated to your aesthetic journey, combining medical precision with artistic vision.
          </p>
        </div>
      </section>

      {/* Doctor Grid */}
      <section className="pb-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {doctors.map((doc, i) => (
             <div key={i} className="group relative flex flex-col gap-6 p-6 rounded-3xl bg-white border border-[#e5e7eb] hover:shadow-xl hover:border-[#8c7355]/20 transition-all duration-500">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#f3f0e7] shadow-inner flex items-end justify-center group-hover:shadow-2xl transition-all duration-500">
                   <Image 
                      src={doc.image}
                      alt={doc.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" // Removed grayscale for better initial impression with these images
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 z-10"></div>
                   
                   <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 z-20">
                      <button className="w-full py-3 bg-white/90 backdrop-blur-sm text-[#1a1a1a] font-bold rounded-xl shadow-lg text-xs uppercase tracking-wider hover:bg-[#d4af37] hover:text-white transition-all flex items-center justify-center gap-2">
                        <span>View Profile</span>
                        <ArrowRight size={14} />
                      </button>
                   </div>
                </div>
                
                <div className="space-y-2 text-center group-hover:text-left transition-all">
                  <div className="flex items-center justify-center group-hover:justify-start gap-2 text-[#8c7355] text-xs font-bold tracking-[0.2em] uppercase">
                     <Award size={14} />
                     <span>{doc.role}</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#1a1a1a]">{doc.name}</h3>
                  <p className="text-[#666] text-sm leading-relaxed line-clamp-2">
                     {doc.desc}
                  </p>
                </div>
             </div>
          ))}
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-24 bg-[#1a1a1a] text-white relative overflow-hidden">
         <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Trust Your Beauty to the Best</h2>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
               <Link href="/login" className="px-10 py-4 bg-[#8c7355] text-white rounded-full font-bold text-sm tracking-widest uppercase hover:scale-105 transition-transform shadow-lg shadow-[#8c7355]/20">
                  Book Consultation
               </Link>
               <button className="px-10 py-4 bg-transparent border border-white/20 text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-white/10 transition-colors">
                  View Medical Credentials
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

const doctors = [
  { 
    name: "Dr. Arisara K.", 
    role: "Dermatologist", 
    desc: "A pioneer in non-surgical rejuvenation with over 15 years of experience in advanced laser therapies and facial contouring.",
    image: "/images/doctor-arisara.png"
  },
  { 
    name: "Dr. Thanawat P.", 
    role: "Plastic Surgeon", 
    desc: "Renowned for his minimalist approach to facial enhancements, ensuring natural-looking symmetry and balance.",
    image: "/images/doctor-thanawat.png"
  },
  { 
    name: "Dr. Sirinya M.", 
    role: "Aesthetic Physician", 
    desc: "Board-certified specialist focusing on holistic skin health, preventive anti-aging, and bespoke vitamin therapies.",
    image: "/images/doctor-sirinya.png"
  }
];
