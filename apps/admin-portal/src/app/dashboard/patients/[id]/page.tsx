"use client";

import { useParams } from "next/navigation";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronLeft,
  Activity,
  Stethoscope,
  X,
  FileText,
  Pill,
  AlertCircle,
  User
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

// Interfaces to replace 'any'
interface Medicine {
    id: number;
    medicine_name: string;
    dosage: string;
    instructions: string;
}

interface MedicalRecord {
    id: number;
    check_in_date: string;
    doctor_id: string;
    diagnosis: string;
    treatment_notes: string;
    prescriptions: Medicine[];
    follow_up: string;
}

interface PatientProfile {
    name: string;
    age: number | string;
    gender: string;
    phone: string;
    email: string;
    address: string;
    member_tier: string;
    total_visits: number;
    last_visit: string;
    img: string;
}

// Mock Patient Profile Data (Simulating DB Fetch)
const PATIENT_PROFILES: Record<string, PatientProfile> = {
    "9902": {
        name: "Nattawat K.",
        age: 28,
        gender: "Male",
        phone: "+66 81 234 5678",
        email: "nattawat.k@example.com",
        address: "123 Sukhumvit Road, Bangkok",
        member_tier: "Gold Member",
        total_visits: 12,
        last_visit: "Oct 12, 2023",
        img: "NK"
    },
    "default": {
        name: "Unknown Patient",
        age: "--",
        gender: "--",
        phone: "--",
        email: "--",
        address: "--",
        member_tier: "Standard",
        total_visits: 0,
        last_visit: "--",
        img: "??"
    }
};

// Mock Medical History Data
const MOCK_HISTORY: Record<string, MedicalRecord[]> = {
    "9902": [
        { 
            id: 1, 
            check_in_date: "2023-10-12", 
            doctor_id: "Dr. Amara", 
            diagnosis: "Skin Dehydration", 
            treatment_notes: "Administered HydraFacial treatment with localized serum booster. Patient reported dryness after recent travel.", 
            prescriptions: [
                { id: 1, medicine_name: "Hyaluronic Moisturizer", dosage: "50ml", instructions: "Apply twice daily" },
                { id: 2, medicine_name: "Gentle Cleanser", dosage: "100ml", instructions: "Use morning and night" }
            ],
            follow_up: "2 weeks"
        },
        { 
            id: 2, 
            check_in_date: "2023-09-15", 
            doctor_id: "Dr. Somchai", 
            diagnosis: "Acne Flare-up", 
            treatment_notes: "LED Light Therapy session (Blue Light). Extracted visible comedones.", 
            prescriptions: [
                { id: 3, medicine_name: "Clindamycin Gel", dosage: "15g", instructions: "Apply on spots only" }
            ],
            follow_up: "1 month"
        }
    ]
};

export default function PatientDetailsPage() {
    const params = useParams();
    const id = (Array.isArray(params?.id) ? params?.id[0] : params?.id) || "9902";
    
    const profile = PATIENT_PROFILES[id] || PATIENT_PROFILES["default"];
    const history = MOCK_HISTORY[id] || [];

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    return (
        <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Top Navigation */}
            <div className="flex items-center gap-2 mb-6">
                <Link href="/dashboard/patients" className="flex items-center gap-1 text-[#9a884c] hover:text-[#edbc1d] transition-colors font-medium text-sm group">
                    <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Patient List
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* LEFT COLUMN: Patient Profile (Sticky) */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                    {/* Main Profile Card */}
                    <div className="bg-white border border-[#e7e2cf] rounded-2xl p-8 shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <User size={120} className="text-[#edbc1d]" />
                        </div>
                        
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="size-24 rounded-full bg-[#f8f5ee] border-2 border-[#edbc1d] flex items-center justify-center text-2xl font-bold text-[#edbc1d] mb-4 shadow-lg shadow-[#edbc1d]/20">
                                {profile.img}
                            </div>
                            <h2 className="font-serif text-2xl font-bold text-[#1b180d]">{profile.name}</h2>
                            <span className="px-3 py-1 bg-[#edbc1d]/10 text-[#edbc1d] text-[10px] font-bold uppercase tracking-widest rounded-full mt-2 border border-[#edbc1d]/20">
                                {profile.member_tier}
                            </span>
                        </div>

                        <div className="mt-8 space-y-4 relative z-10">
                            <div className="flex items-center gap-3 text-sm p-3 bg-[#fcfbf8] rounded-xl border border-[#f3f0e7] hover:border-[#edbc1d]/30 transition-colors">
                                <Phone size={16} className="text-[#9a884c]" />
                                <span className="text-[#1b180d] font-medium">{profile.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm p-3 bg-[#fcfbf8] rounded-xl border border-[#f3f0e7] hover:border-[#edbc1d]/30 transition-colors">
                                <Mail size={16} className="text-[#9a884c]" />
                                <span className="text-[#1b180d] font-medium truncate">{profile.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm p-3 bg-[#fcfbf8] rounded-xl border border-[#f3f0e7] hover:border-[#edbc1d]/30 transition-colors">
                                <MapPin size={16} className="text-[#9a884c]" />
                                <span className="text-[#1b180d] font-medium">{profile.address}</span>
                            </div>
                        </div>
                    </div>

                    {/* Vitals / Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-[#e7e2cf] shadow-sm text-center">
                            <p className="text-[10px] uppercase font-bold text-[#9a884c] tracking-widest">Total Visits</p>
                            <p className="text-2xl font-serif font-bold text-[#1b180d] mt-1">{profile.total_visits}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-[#e7e2cf] shadow-sm text-center">
                            <p className="text-[10px] uppercase font-bold text-[#9a884c] tracking-widest">Age</p>
                            <p className="text-2xl font-serif font-bold text-[#1b180d] mt-1">{profile.age}</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: Medical History Timeline */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="flex items-center justify-between">
                        <h3 className="font-serif text-2xl font-bold text-[#1b180d] flex items-center gap-2">
                            <Activity className="text-[#edbc1d]" />
                            Medical History
                        </h3>
                        <button 
                            onClick={() => setIsAddModalOpen(true)}
                            className="px-4 py-2 bg-[#1b180d] text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-[#333] transition-colors shadow-lg shadow-[#1b180d]/20 active:scale-95 transform"
                        >
                            + Add Record
                        </button>
                    </div>

                    <div className="relative border-l-2 border-[#e7e2cf] ml-4 md:ml-6 space-y-8 md:space-y-12 pb-12">
                        {history.length > 0 ? (
                            history.map((record: MedicalRecord) => (
                                <div key={record.id} className="relative pl-8 md:pl-10 group">
                                    {/* Timeline Dot */}
                                    <div className="absolute -left-[9px] top-0 size-4 bg-[#fcfbf8] border-4 border-[#edbc1d] rounded-full group-hover:scale-125 transition-transform shadow-[0_0_10px_#edbc1d]"></div>
                                    
                                    {/* Record Card */}
                                    <div className="bg-white border border-[#e7e2cf] rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group-hover:border-[#edbc1d]/50">
                                        {/* Header */}
                                        <div className="flex flex-wrap justify-between items-start gap-4 mb-6 border-b border-[#f3f0e7] pb-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="px-2.5 py-0.5 bg-[#f8f5ee] text-[#1b180d] text-[10px] font-bold uppercase tracking-widest rounded border border-[#e7e2cf]">
                                                        {new Date(record.check_in_date).toLocaleDateString()}
                                                    </span>
                                                    <span className="text-[#9a884c] text-xs font-medium flex items-center gap-1">
                                                        <Clock size={12} /> 10:30 AM
                                                    </span>
                                                </div>
                                                <h4 className="font-bold text-lg text-[#1b180d] flex items-center gap-2">
                                                    {record.diagnosis}
                                                </h4>
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#edbc1d]/10 rounded-lg border border-[#edbc1d]/20">
                                                <Stethoscope size={16} className="text-[#edbc1d]" />
                                                <span className="text-xs font-bold text-[#1b180d]">{record.doctor_id}</span>
                                            </div>
                                        </div>

                                        {/* Content Grid */}
                                        <div className="grid md:grid-cols-2 gap-8">
                                            {/* Notes */}
                                            <div className="space-y-3">
                                                <p className="text-xs font-bold text-[#9a884c] uppercase tracking-widest flex items-center gap-2">
                                                    <FileText size={14} /> Treatment Notes
                                                </p>
                                                <p className="text-sm text-[#555] leading-relaxed bg-[#fcfbf8] p-4 rounded-xl border border-[#f3f0e7]">
                                                    {record.treatment_notes}
                                                </p>
                                            </div>

                                            {/* Prescriptions */}
                                            <div className="space-y-3">
                                                <p className="text-xs font-bold text-[#9a884c] uppercase tracking-widest flex items-center gap-2">
                                                    <Pill size={14} /> Prescriptions
                                                </p>
                                                <div className="space-y-2">
                                                    {record.prescriptions.map((p: Medicine) => (
                                                        <div key={p.id} className="flex justify-between items-center text-sm bg-[#fcfbf8] p-3 rounded-xl border border-[#f3f0e7] group-hover:bg-[#edbc1d]/5 transition-colors">
                                                            <span className="font-bold text-[#1b180d]">{p.medicine_name}</span>
                                                            <span className="text-[10px] font-bold text-[#9a884c] bg-white px-2 py-0.5 rounded border border-[#e7e2cf]">{p.dosage}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Footer */}
                                        <div className="mt-6 pt-4 border-t border-[#f3f0e7] flex items-center gap-2">
                                            <AlertCircle size={14} className="text-[#edbc1d]" />
                                            <p className="text-xs text-[#9a884c]">Follow up required in <span className="font-bold text-[#1b180d]">{record.follow_up}</span></p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="pl-10 py-12">
                                <div className="bg-[#fcfbf8] border-2 border-dashed border-[#e7e2cf] rounded-2xl p-12 text-center">
                                    <div className="size-16 bg-[#f3f0e7] rounded-full flex items-center justify-center mx-auto mb-4 text-[#9a884c]">
                                        <FileText size={32} />
                                    </div>
                                    <h3 className="font-serif text-lg font-bold text-[#1b180d]">No Medical Records</h3>
                                    <p className="text-[#9a884c] text-sm mt-1">This patient hasn&apos;t had any treatments yet.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Record Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1b180d]/20 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-[#fcfbf8] w-full max-w-xl rounded-2xl shadow-2xl border border-[#e7e2cf] overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-[#e7e2cf] flex justify-between items-center">
                            <h3 className="font-serif text-xl font-bold text-[#1b180d]">Add Medical Record</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-[#9a884c] hover:bg-[#edbc1d]/10 hover:text-[#edbc1d] p-2 rounded-full transition-all"><X size={20} /></button>
                        </div>
                        
                        <div className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                {/* Date */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Date</label>
                                    <input type="date" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" />
                                </div>
                                {/* Doctor */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Attending Doctor</label>
                                    <select className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm appearance-none">
                                        <option>Dr. Amara</option>
                                        <option>Dr. Somchai</option>
                                        <option>Dr. Pranee</option>
                                    </select>
                                </div>
                            </div>

                            {/* Diagnosis */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Diagnosis</label>
                                <input type="text" className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] placeholder:text-[#9a884c]/40 outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm" placeholder="e.g. Skin Dehydration, Acne Vulgaris" />
                            </div>

                            {/* Treatment Notes */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-[#9a884c]">Treatment Notes</label>
                                <textarea rows={4} className="w-full bg-white border border-[#e7e2cf] rounded-xl px-4 py-3 text-[#1b180d] placeholder:text-[#9a884c]/40 outline-none focus:border-[#edbc1d] focus:ring-4 focus:ring-[#edbc1d]/10 transition-all shadow-sm resize-none" placeholder="Describe the procedure, finding, or consultation notes..."></textarea>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-[#e7e2cf] rounded-xl font-bold text-[#9a884c] hover:bg-[#f3f0e7] hover:text-[#1b180d] transition-colors">Cancel</button>
                                <button className="flex-1 py-3 bg-[#edbc1d] text-[#1b180d] rounded-xl font-bold hover:bg-[#d4a81a] shadow-lg shadow-[#edbc1d]/20 hover:shadow-[#edbc1d]/40 transition-all transform active:scale-95">Save Record</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
