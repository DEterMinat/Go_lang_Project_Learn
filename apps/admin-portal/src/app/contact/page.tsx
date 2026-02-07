
import AIChatWidget from "@/components/features/AIChatWidget";
import { MapPin, Phone, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#Fcfbf9] text-[#1a1a1a] font-sans">
      <Navbar />

      {/* Map Hero Section */}
      <section className="relative h-[600px] w-full bg-[#e5e5e5]">
         {/* Full Width Map */}
         <iframe 
            src="https://maps.google.com/maps?q=123+Charoen+Krung+Road,+Bangkok&t=m&z=15&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full grayscale-[50%]"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
         ></iframe>

         {/* Floating Info Card */}
         <div className="absolute top-1/2 left-4 md:left-20 -translate-y-1/2 z-10">
            <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm border border-gray-100">
               <span className="text-[#d4af37] text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block">Flagship Location</span>
               <h2 className="text-3xl font-serif font-bold text-[#1a1a1a] mb-6">Bangkok Riverside</h2>
               
               <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4">
                     <MapPin className="text-[#d4af37] mt-1 shrink-0" size={18} />
                     <div>
                        <p className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider mb-1">Address</p>
                        <p className="text-[#666] text-sm leading-relaxed">
                           123 Charoen Krung Road,<br/>
                           Bang Kho Laem, Bangkok 10120
                        </p>
                     </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                     <div className="text-[#d4af37] mt-1 shrink-0">
                        <span className="material-symbols-outlined text-lg">schedule</span>
                     </div>
                     <div>
                        <p className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider mb-1">Opening Hours</p>
                        <p className="text-[#666] text-sm">Daily: 10:00 AM – 08:00 PM</p>
                     </div>
                  </div>

                  <div className="flex items-start gap-4">
                     <Phone className="text-[#d4af37] mt-1 shrink-0" size={18} />
                     <div>
                        <p className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider mb-1">Contact</p>
                        <p className="text-[#666] text-sm">+66 2 123 4567</p>
                        <p className="text-[#666] text-sm">concierge@luxeaura.com</p>
                     </div>
                  </div>
               </div>

               <div className="space-y-3">
                  <button className="w-full py-3 bg-[#d4af37] hover:bg-[#b08d26] text-white rounded-xl font-bold text-sm transition-colors shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2">
                     <span className="material-symbols-outlined text-lg">directions</span>
                     Get Directions
                  </button>
                  <button className="w-full py-3 bg-white border border-[#d4af37] text-[#d4af37] hover:bg-[#fff9e6] rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                     <span className="material-symbols-outlined text-lg">360</span>
                     Virtual Tour
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 bg-[#Fcfbf9]">
         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left Col: Info & Visuals */}
            <div className="space-y-12">
               <div>
                  <h2 className="text-4xl font-serif font-bold text-[#1a1a1a] mb-6">Experience Personalized Care</h2>
                  <p className="text-[#666] text-lg leading-relaxed mb-8">
                     Whether you have a question about our treatments or wish to schedule a consultation with our world-class specialists, our concierge team is here to assist you.
                  </p>
                  
                  <div className="flex gap-12 border-t border-[#e5e7eb] pt-8">
                     <div>
                        <h4 className="text-[#d4af37] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">Social Hub</h4>
                        <div className="flex gap-4">
                           <div className="w-10 h-10 rounded-full bg-[#fff9e6] flex items-center justify-center text-[#d4af37] hover:scale-110 transition-transform cursor-pointer">
                              <span className="material-symbols-outlined">public</span>
                           </div>
                           <div className="w-10 h-10 rounded-full bg-[#fff9e6] flex items-center justify-center text-[#d4af37] hover:scale-110 transition-transform cursor-pointer">
                              <span className="material-symbols-outlined">photo_camera</span>
                           </div>
                           <div className="w-10 h-10 rounded-full bg-[#fff9e6] flex items-center justify-center text-[#d4af37] hover:scale-110 transition-transform cursor-pointer">
                              <span className="material-symbols-outlined">chat_bubble</span>
                           </div>
                        </div>
                     </div>
                     <div>
                        <h4 className="text-[#d4af37] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">WhatsApp / Line</h4>
                        <p className="text-xl font-bold text-[#1a1a1a]">@LuxeAuraTH</p>
                     </div>
                  </div>
               </div>

               <div className="relative h-[400px] rounded-[2rem] overflow-hidden shadow-xl">
                    <div className="absolute inset-0 bg-[url('/images/hero-interior.png')] bg-cover bg-center transition-transform hover:scale-105 duration-700"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8">
                       <p className="text-white text-lg font-serif italic text-center">
                          &quot;Redefining beauty through precision and elegance.&quot;
                       </p>
                    </div>
               </div>
            </div>

            {/* Right Col: Form Card */}
            <div>
               <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-[#f0f0f0] sticky top-24">
                  <h3 className="text-2xl font-serif font-bold text-[#1a1a1a] mb-8">Get In Touch</h3>
                  <form className="space-y-6">
                     <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/40">Full Name</label>
                           <input className="w-full bg-[#Fcfbf9] border border-[#e5e7eb] rounded-xl px-4 py-3 focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="Jane Doe" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/40">Email Address</label>
                           <input className="w-full bg-[#Fcfbf9] border border-[#e5e7eb] rounded-xl px-4 py-3 focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="jane@example.com" />
                        </div>
                     </div>
                     
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/40">Treatment of Interest</label>
                        <select className="w-full bg-[#Fcfbf9] border border-[#e5e7eb] rounded-xl px-4 py-3 focus:outline-none focus:border-[#d4af37] transition-colors appearance-none text-[#666]">
                           <option>Facial Rejuvenation</option>
                           <option>Body Contouring</option>
                           <option>Laser Therapy</option>
                           <option>Consultation</option>
                        </select>
                     </div>

                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#1a1a1a]/40">Message</label>
                        <textarea className="w-full bg-[#Fcfbf9] border border-[#e5e7eb] rounded-xl px-4 py-3 focus:outline-none focus:border-[#d4af37] transition-colors resize-none h-32" placeholder="How can we help you?"></textarea>
                     </div>

                     <button className="w-full py-4 bg-[#d4af37] hover:bg-[#b08d26] text-white rounded-xl font-bold uppercase tracking-widest text-xs transition-all shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 group">
                        <span>Send Message</span>
                        <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                     </button>
                  </form>
               </div>
            </div>
         </div>
      </section>

      <AIChatWidget />
    </main>
  );
}
