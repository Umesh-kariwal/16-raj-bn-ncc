import React, { useState } from 'react';
import { 
  Shield, 
  Award, 
  Users, 
  Tent, 
  Target, 
  Compass, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  BookOpen, 
  Bell,
  FileText,
  Image as GalleryIcon,
  GraduationCap,
  Sparkles,
  Flame,
  ChevronRight,
  Camera,
  MapPin,
  Clock,
  Star,
  Check,
  Medal,
  Briefcase,
  Layers,
  Zap,
  Info,
  RotateCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { storageAdapter } from '../services/storageAdapter';
import { NCCLogo } from '../components/NCCLogo';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { unitConfig } = useApp();
  const { hasPermission } = useAuth();

  const cadets = storageAdapter.getCadets();
  const announcements = storageAdapter.getAnnouncements().filter(a => a.isActive);
  const camps = storageAdapter.getCamps();

  // State for flipped Certificate cards
  const [flippedCertIds, setFlippedCertIds] = useState<string[]>([]);

  const toggleFlipCert = (certId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFlippedCertIds(prev => 
      prev.includes(certId) ? prev.filter(id => id !== certId) : [...prev, certId]
    );
  };

  const year1Count = cadets.filter(c => c.currentYearLevel === '1st Year').length;
  const year2Count = cadets.filter(c => c.currentYearLevel === '2nd Year').length;
  const year3Count = cadets.filter(c => c.currentYearLevel === '3rd Year').length;
  const totalActive = year1Count + year2Count + year3Count;

  return (
    <div className="space-y-16 md:space-y-24 animate-fade-in pb-20">
      
      {/* 1. GRAND CINEMATIC HERO SECTION WITH HIGH-IMPACT GRADIENT & OVERLAY */}
      <section className="relative min-h-[520px] md:min-h-[620px] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#B89758]/60 flex items-end">
        {/* Background Tricolor & Military Pride Backdrop */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        
        {/* Multi-Layer Deep Gradient Overlay ensuring 100% Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1E36] via-[#0C1E36]/85 to-[#0C1E36]/40" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0C1E36]/30 to-[#0C1E36]/90" />

        {/* Hero Content Box */}
        <div className="relative z-10 p-6 md:p-14 max-w-4xl space-y-6 text-white">
          
          {/* Top Unit Insignia & Motto Strip */}
          <div className="flex flex-wrap items-center gap-3">
            <NCCLogo size="md" />
            <div className="h-6 w-px bg-[#B89758]/60 hidden sm:block" />
            <span className="text-xs md:text-sm font-serif font-bold text-[#FFD700] tracking-widest uppercase bg-[#8B0000]/90 px-3.5 py-1 rounded-md border border-[#B89758]/40 shadow-sm">
              16 RAJASTHAN BATTALION NCC
            </span>
          </div>

          {/* Main Title Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight text-white leading-tight drop-shadow-md">
              16 Raj BN NCC Portal
            </h1>
            <p className="text-lg md:text-2xl text-[#FFD700] font-serif font-bold tracking-wide">
              Government Engineering College, Barmer
            </p>
          </div>

          {/* Official Motto Banner */}
          <div className="bg-[#0C1E36]/95 border-l-4 border-[#B89758] p-4 rounded-r-xl max-w-2xl backdrop-blur-xs space-y-1.5 border-y border-r border-[#B89758]/30 shadow-md">
            <p className="text-xs md:text-sm text-white font-serif italic font-bold">
              "Unity and Discipline • एकता और अनुशासन"
            </p>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Fostering patriotism, military leadership, physical endurance, and selfless devotion in college youth across Rajasthan.
            </p>
          </div>

          {/* Action Callouts */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('cadets')}
              className="px-6 py-3.5 bg-[#B89758] hover:bg-[#a38449] text-[#0C1E36] font-serif font-bold text-xs uppercase tracking-wider rounded-xl border border-[#FFD700] shadow-lg flex items-center space-x-2 transition-all hover:scale-105 min-h-[44px]"
            >
              <Shield className="w-4 h-4 text-[#0C1E36]" />
              <span>Explore Cadet Roster</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('about')}
              className="px-6 py-3.5 bg-[#8B0000] hover:bg-[#700000] text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl border border-[#B89758]/60 shadow-lg flex items-center space-x-2 transition-all hover:scale-105 min-h-[44px]"
            >
              <Award className="w-4 h-4 text-[#FFD700]" />
              <span>Unit Heritage & History</span>
            </button>

            {hasPermission('CADET') && (
              <button
                onClick={() => onNavigate('attendance')}
                className="px-4 py-3.5 text-xs font-serif font-bold text-slate-200 hover:text-white underline underline-offset-4 flex items-center space-x-1"
              >
                <span>Cadet Portal →</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. PROUD NCC LEGACY, CERTIFICATES & CAREER BENEFITS WITH 3D FLIP CARDS */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-12 space-y-10 shadow-sm relative overflow-hidden">
        
        {/* Decorative Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="w-1/3 h-full bg-[#B71C1C]" />
          <div className="w-1/3 h-full bg-[#0C1E36]" />
          <div className="w-1/3 h-full bg-[#0288D1]" />
        </div>

        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-[#8B0000]/10 border border-[#8B0000]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#8B0000] uppercase font-serif">
            <Medal className="w-4 h-4 text-[#B89758]" />
            <span>INTERACTIVE 3D FLIP CARDS • EXCELLENCE & CAREER PRIVILEGES</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold font-serif text-[#0C1E36] leading-snug">
            The Honor of NCC & Cadet Certificate Privileges
          </h2>
          <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
            Click any certificate card to flip and view complete eligibility criteria, exam syllabus, and direct Armed Forces officer entry privileges.
          </p>
        </div>

        {/* Certificate 3D Flip Cards Grid ('A', 'B', 'C') */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Certificate 'A' Flip Card */}
          <div 
            className="group h-[480px] [perspective:1000px] cursor-pointer"
            onClick={(e) => toggleFlipCert('cert-a', e)}
          >
            <div 
              className={`relative h-full w-full rounded-2xl transition-all duration-700 [transform-style:preserve-3d] shadow-sm hover:shadow-md ${
                flippedCertIds.includes('cert-a') ? '[transform:rotateY(180deg)]' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#FAF9F6] border border-slate-200 [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-hidden">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold font-serif text-slate-500 uppercase tracking-widest">Junior Division (JD/JW)</span>
                    <span className="bg-slate-200 text-slate-800 font-serif font-extrabold text-xs px-2.5 py-1 rounded-md">
                      GRADE 'A'
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-[#0C1E36]">NCC 'A' Certificate</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Awarded to Junior Division cadets in schools (Class 8th to 10th) upon completing 2 years of training and 1 annual camp.
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-200 text-xs text-slate-700">
                    <div className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-[#8B0000] flex-shrink-0 mt-0.5" />
                      <span>Foundational foot drill, turnout & first-aid training.</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-[#8B0000] flex-shrink-0 mt-0.5" />
                      <span>Bonus weightage in school admissions & police cadet wings.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-sans italic">Click to view exam syllabus & details</span>
                  <button 
                    onClick={(e) => toggleFlipCert('cert-a', e)}
                    className="px-3 py-1.5 bg-[#0C1E36] text-[#FFD700] font-serif font-bold text-xs rounded-lg flex items-center space-x-1"
                  >
                    <span>Flip Details</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#0C1E36] text-white border-2 border-[#B89758] [transform:rotateY(180deg)] [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                    <span className="font-bold font-serif text-xs text-[#FFD700] uppercase tracking-wider">
                      CERTIFICATE 'A' DETAILS
                    </span>
                    <RotateCw className="w-4 h-4 text-[#FFD700]" />
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Eligibility Criteria:</div>
                    <p className="text-slate-300 text-[11px] font-sans">Minimum 75% parade attendance in JD/JW wing + 1 ATC/CATC Camp clearance.</p>
                  </div>

                  <div className="space-y-1 text-xs pt-1 border-t border-slate-700">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Exam Pattern:</div>
                    <p className="text-slate-300 text-[11px] font-sans">Written Test (Drill, WT, Hygiene, Map Reading) + Practical Drill & .22 Firing.</p>
                  </div>

                  <div className="space-y-1 text-xs pt-1 border-t border-slate-700">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Career Advantages:</div>
                    <ul className="space-y-1 text-slate-200 text-[11px]">
                      <li className="flex items-start space-x-1">
                        <Check className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span>Builds military foundation for College Senior Division 'B' & 'C' certs.</span>
                      </li>
                      <li className="flex items-start space-x-1">
                        <Check className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span>Preference in Junior Police Cadet Corps & Sainik School admissions.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 italic">Tap to return to overview</span>
                  <button 
                    onClick={(e) => toggleFlipCert('cert-a', e)}
                    className="px-3 py-1.5 bg-[#8B0000] text-white font-serif font-bold text-xs rounded-lg border border-[#B89758]"
                  >
                    <span>Flip Back ↺</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Certificate 'B' Flip Card */}
          <div 
            className="group h-[480px] [perspective:1000px] cursor-pointer"
            onClick={(e) => toggleFlipCert('cert-b', e)}
          >
            <div 
              className={`relative h-full w-full rounded-2xl transition-all duration-700 [transform-style:preserve-3d] shadow-sm hover:shadow-md ${
                flippedCertIds.includes('cert-b') ? '[transform:rotateY(180deg)]' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#FAF9F6] border border-slate-200 [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-hidden">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                    <span className="text-xs font-bold font-serif text-[#0C1E36] uppercase tracking-widest">Senior Division (SD/SW)</span>
                    <span className="bg-[#0C1E36] text-[#FFD700] font-serif font-extrabold text-xs px-2.5 py-1 rounded-md">
                      GRADE 'B'
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-[#0C1E36]">NCC 'B' Certificate</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Earned in 1st & 2nd Year College by Senior Division (SD/SW) cadets after attending regular drill, weapon training, and 1 CATC Camp.
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-200 text-xs text-slate-700">
                    <div className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-[#8B0000] flex-shrink-0 mt-0.5" />
                      <span>.22 rifle target range marksmanship & map reading.</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-[#8B0000] flex-shrink-0 mt-0.5" />
                      <span><strong>3% Bonus Marks</strong> in BSF, CRPF, CISF, SSB, ITBP & Police.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-sans italic">Click to view exam syllabus & details</span>
                  <button 
                    onClick={(e) => toggleFlipCert('cert-b', e)}
                    className="px-3 py-1.5 bg-[#0C1E36] text-[#FFD700] font-serif font-bold text-xs rounded-lg flex items-center space-x-1"
                  >
                    <span>Flip Details</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#0C1E36] text-white border-2 border-[#B89758] [transform:rotateY(180deg)] [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                    <span className="font-bold font-serif text-xs text-[#FFD700] uppercase tracking-wider">
                      CERTIFICATE 'B' DETAILS
                    </span>
                    <RotateCw className="w-4 h-4 text-[#FFD700]" />
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Eligibility Criteria:</div>
                    <p className="text-slate-300 text-[11px] font-sans">2nd Year College SD/SW Cadet with 75% parade attendance + 1 CATC/ATC Camp clearance.</p>
                  </div>

                  <div className="space-y-1 text-xs pt-1 border-t border-slate-700">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Exam Syllabus:</div>
                    <p className="text-slate-300 text-[11px] font-sans">Written (Drill, WT, Map Reading, Leadership, FC/BC) + Practical (Turnout, Squad Drill, .22 Firing).</p>
                  </div>

                  <div className="space-y-1 text-xs pt-1 border-t border-slate-700">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Recruitment Privileges:</div>
                    <ul className="space-y-1 text-slate-200 text-[11px]">
                      <li className="flex items-start space-x-1">
                        <Zap className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span><strong>3% Extra Bonus Marks</strong> in BSF, CRPF, CISF, SSB, ITBP & Police Constable/SI.</span>
                      </li>
                      <li className="flex items-start space-x-1">
                        <Zap className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span>Prerequisite qualification required to appear for 'C' Certificate exam.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 italic">Tap to return to overview</span>
                  <button 
                    onClick={(e) => toggleFlipCert('cert-b', e)}
                    className="px-3 py-1.5 bg-[#8B0000] text-white font-serif font-bold text-xs rounded-lg border border-[#B89758]"
                  >
                    <span>Flip Back ↺</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Certificate 'C' Flip Card (GOLD STANDARD) */}
          <div 
            className="group h-[480px] [perspective:1000px] cursor-pointer"
            onClick={(e) => toggleFlipCert('cert-c', e)}
          >
            <div 
              className={`relative h-full w-full rounded-2xl transition-all duration-700 [transform-style:preserve-3d] shadow-lg hover:shadow-xl ${
                flippedCertIds.includes('cert-c') ? '[transform:rotateY(180deg)]' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#0C1E36] text-white border-2 border-[#B89758] [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-hidden">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-700 pb-3 gap-2">
                    <span className="text-xs font-bold font-serif text-[#FFD700] uppercase tracking-widest truncate">3rd Year SD/SW Senior</span>
                    <div className="flex items-center space-x-1.5 flex-shrink-0">
                      <span className="bg-[#8B0000] text-[#FFD700] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-[#FFD700] flex items-center space-x-1 shadow-xs">
                        <Star className="w-2.5 h-2.5 fill-[#FFD700]" />
                        <span>SUPREME PRIVILEGE</span>
                      </span>
                      <span className="bg-[#8B0000] text-white font-serif font-extrabold text-xs px-2.5 py-1 rounded-md border border-[#B89758]">
                        GOLD 'C'
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-white">NCC 'C' Certificate</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    The highest qualification in NCC. Awarded to 3rd-year college cadets with 75% parade attendance and CATC/RDC camp clearance.
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-700 text-xs text-slate-200">
                    <div className="flex items-start space-x-2">
                      <Zap className="w-4 h-4 text-[#FFD700] flex-shrink-0 mt-0.5" />
                      <span><strong>DIRECT SSB INTERVIEW (NO CDS WRITTEN EXAM)</strong> for Indian Army (OTA Chennai), Navy & Air Force.</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Zap className="w-4 h-4 text-[#FFD700] flex-shrink-0 mt-0.5" />
                      <span><strong>20 Bonus Marks</strong> in Agnipath / Agniveer recruitment.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-sans italic">Click to view SSB direct entry details</span>
                  <button 
                    onClick={(e) => toggleFlipCert('cert-c', e)}
                    className="px-3 py-1.5 bg-[#8B0000] text-[#FFD700] font-serif font-bold text-xs rounded-lg flex items-center space-x-1 border border-[#B89758]"
                  >
                    <span>Flip Details</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#0C1E36] text-white border-2 border-[#FFD700] [transform:rotateY(180deg)] [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                    <span className="font-bold font-serif text-xs text-[#FFD700] uppercase tracking-wider flex items-center space-x-1">
                      <Star className="w-3.5 h-3.5 fill-[#FFD700]" />
                      <span>DIRECT SSB & OFFICER ENTRY</span>
                    </span>
                    <RotateCw className="w-4 h-4 text-[#FFD700]" />
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Eligibility Criteria:</div>
                    <p className="text-slate-300 text-[11px] font-sans">Passed 'B' Cert + 3rd Year College + 75% parade attendance + 1 CATC + 1 Special Camp (RDC/TSC/NIC/YEP/AAC).</p>
                  </div>

                  <div className="space-y-1 text-xs pt-1 border-t border-slate-700">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Direct Officer SSB Entry:</div>
                    <ul className="space-y-1 text-slate-200 text-[11px]">
                      <li className="flex items-start space-x-1">
                        <Zap className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span><strong>NO CDS WRITTEN EXAM NEEDED:</strong> Direct SSB Interview call letter for Indian Army (OTA Chennai) - NCC Special Entry Scheme.</span>
                      </li>
                      <li className="flex items-start space-x-1">
                        <Zap className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span>Direct SSB Interview for Indian Navy & Air Force Flying Branch.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-1 text-xs pt-1 border-t border-slate-700">
                    <div className="font-serif font-bold text-[#B89758] uppercase text-[11px]">Recruitment & PSU Benefits:</div>
                    <ul className="space-y-1 text-slate-200 text-[11px]">
                      <li className="flex items-start space-x-1">
                        <Check className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span><strong>20 Bonus Marks</strong> in Agniveer Army, Navy & Air Force.</span>
                      </li>
                      <li className="flex items-start space-x-1">
                        <Check className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span><strong>5% Extra Marks</strong> in UPSC CAPF Assistant Commandant.</span>
                      </li>
                      <li className="flex items-start space-x-1">
                        <Check className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                        <span>Priority reservation in Rajasthan Police & Central PSUs.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 italic">Tap to return to overview</span>
                  <button 
                    onClick={(e) => toggleFlipCert('cert-c', e)}
                    className="px-3 py-1.5 bg-[#8B0000] text-white font-serif font-bold text-xs rounded-lg border border-[#B89758]"
                  >
                    <span>Flip Back ↺</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Exclusive Benefits Grid */}
        <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6">
          <h3 className="text-lg md:text-xl font-bold font-serif text-[#0C1E36] border-b border-slate-200 pb-3 flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-[#8B0000]" />
            <span>Summary of Official Government & Armed Forces Privileges</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
            <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-1.5 shadow-xs">
              <div className="font-bold text-[#0C1E36] text-sm font-serif flex items-center space-x-1.5">
                <Shield className="w-4 h-4 text-[#8B0000]" />
                <span>NCC Special Entry Scheme</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                'C' Certificate holders (Alpha/Beta grade) bypass the CDS written examination and directly appear for SSB Interviews for Indian Army OTA Chennai (50+ vacancies per course).
              </p>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-1.5 shadow-xs">
              <div className="font-bold text-[#0C1E36] text-sm font-serif flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-[#B89758]" />
                <span>Paramilitary & Police Preference</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Direct preference and bonus marks in BSF, CRPF, CISF, ITBP, RPF, and Rajasthan State Police constable & Sub-Inspector direct recruitments.
              </p>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-1.5 shadow-xs">
              <div className="font-bold text-[#0C1E36] text-sm font-serif flex items-center space-x-1.5">
                <GraduationCap className="w-4 h-4 text-[#0C1E36]" />
                <span>Academic Weightage & PSUs</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                5-10% grace weightage marks in University Master's degree admissions, plus priority hiring in Reliance Security, Defence PSUs, and HAL.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SENSIBLE CUSTOM VISUAL ARTWORK CAROUSEL FOR DRILL, FLAG & WEAPONS */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200 pb-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Camera className="w-4 h-4 text-[#B89758]" />
              <span>AUTHENTIC MILITARY INSTRUCTION & VISUAL CHRONICLE</span>
            </div>
            <h2 className="text-xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              16 Raj BN NCC Training Modules
            </h2>
          </div>
        </div>

        {/* Custom Visual Cards Grid (Zero Unsplash ID Errors) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Drill & Ceremonial Guard of Honour */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-4 p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-[#0C1E36] to-slate-900 border border-[#B89758]/50 p-6 flex flex-col justify-between text-white overflow-hidden">
                <div className="flex items-center justify-between">
                  <NCCLogo size="sm" />
                  <span className="text-[10px] font-mono font-bold bg-[#8B0000] text-white px-2.5 py-0.5 rounded border border-[#B89758]/40">
                    PARADE DRILL
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-lg font-bold font-serif text-[#FFD700]">Squad Drill & Ceremonials</div>
                  <p className="text-[11px] text-slate-300 font-sans">16 Raj BN Cadet Marching Contingent</p>
                </div>

                <div className="text-[10px] font-mono text-slate-400">
                  Cadet Turnout • Arms Drill • Guard of Honour
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-[#0C1E36] font-serif">Ceremonial Foot & Arms Drill</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Cadets master precision squad foot drill, turnout inspections, rifle salutes, and ceremonial Guard of Honour for national events.
                </p>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#8B0000] font-bold border-t border-slate-100 font-serif">
              Location: College Parade Ground
            </div>
          </div>

          {/* Card 2: .22 Rifle Marksmanship & Range Firing */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-4 p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-[#8B0000] to-slate-950 border border-[#B89758]/50 p-6 flex flex-col justify-between text-white overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-[#0C1E36] flex items-center justify-center text-[#FFD700]">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-[#B89758] text-[#0C1E36] px-2 py-0.5 rounded">
                    25-YARD RANGE
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-lg font-bold font-serif text-[#FFD700]">.22 Deluxe Rifle Marksmanship</div>
                  <p className="text-[11px] text-slate-200 font-sans">Holding, Aiming & Grouping Drill</p>
                </div>

                <div className="text-[10px] font-mono text-slate-300">
                  Calibre: 0.22" • Target Ring Grouping
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-[#0C1E36] font-serif">Rifle Target Range Firing</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Practical firing instruction under Range Officer supervision. Cadets practice prone position firing, sight alignment, and trigger press.
                </p>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#8B0000] font-bold border-t border-slate-100 font-serif">
              Location: Battalion Armoury Firing Range
            </div>
          </div>

          {/* Card 3: CATC & RDC Camps Training */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-4 p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-[#0C1E36] via-[#8B0000] to-slate-900 border border-[#B89758]/50 p-6 flex flex-col justify-between text-white overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-[#B89758] flex items-center justify-center text-[#0C1E36]">
                    <Tent className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-[#0C1E36] text-[#FFD700] px-2 py-0.5 rounded border border-[#B89758]/40">
                    ANNUAL CAMPS
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-lg font-bold font-serif text-[#FFD700]">CATC & RDC Expeditions</div>
                  <p className="text-[11px] text-slate-200 font-sans">10-Day Field & Cultural Camps</p>
                </div>

                <div className="text-[10px] font-mono text-slate-300">
                  Obstacle Course • Map Reading • Night March
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-[#0C1E36] font-serif">Combined Annual Training Camps</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Intensive 10-day military camp experience covering obstacle courses, tent pitching, compass navigation, and cultural events.
                </p>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#8B0000] font-bold border-t border-slate-100 font-serif">
              Location: Jodhpur Military Station & Delhi Garrison
            </div>
          </div>
        </div>
      </section>

      {/* 4. WEAPONS & TACTICAL EQUIPMENT TRAINING SPECIFICATIONS */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 space-y-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Target className="w-4 h-4 text-[#B89758]" />
              <span>MILITARY INSTRUCTION & EQUIPMENT SCHEMATIC</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              Weapons Training Syllabus
            </h2>
          </div>
          <span className="text-xs bg-slate-100 text-[#0C1E36] font-bold px-3.5 py-1.5 rounded-lg border border-slate-300 font-mono">
            Official DGNCC Army Wing Syllabus
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Weapon 1 */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#0C1E36] text-[#FFD700] flex items-center justify-center font-bold">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0C1E36] text-lg font-serif">.22 Deluxe Sporting Rifle</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Primary marksmanship training rifle. Cadets learn holding, aiming, trigger operation, and 25-yard range firing grouping.
            </p>
            <div className="space-y-1 text-[11px] font-mono text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Calibre:</span>
                <span className="font-bold text-[#0C1E36]">0.22" (5.56 mm)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Effective Range:</span>
                <span className="font-bold text-[#0C1E36]">25 Yards (23 m)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Muzzle Velocity:</span>
                <span className="font-bold text-[#0C1E36]">270 m/s</span>
              </div>
            </div>
          </div>

          {/* Weapon 2 */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#8B0000] text-white flex items-center justify-center font-bold">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0C1E36] text-lg font-serif">7.62mm Self-Loading Rifle (SLR)</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Tactical rifle handling, stripping and assembling, loading/unloading drills, and ceremonial arms drill routines.
            </p>
            <div className="space-y-1 text-[11px] font-mono text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Calibre:</span>
                <span className="font-bold text-[#0C1E36]">7.62 mm NATO</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Magazine:</span>
                <span className="font-bold text-[#0C1E36]">20 Rounds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Effective Range:</span>
                <span className="font-bold text-[#0C1E36]">300 Yards</span>
              </div>
            </div>
          </div>

          {/* Instrument 3 */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#B89758] text-[#0C1E36] flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0C1E36] text-lg font-serif">Map Reading & Compass</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Prismatic compass usage, calculating grid bearings, terrain evaluation, night march navigation, and section formations.
            </p>
            <div className="space-y-1 text-[11px] font-mono text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Instrument:</span>
                <span className="font-bold text-[#0C1E36]">Prismatic Compass Mk III</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Map Scale:</span>
                <span className="font-bold text-[#0C1E36]">1:50,000 Topo Sheet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service:</span>
                <span className="font-bold text-[#0C1E36]">Night March Navigation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OFFICIAL COLLEGE UNIT SEAT CAPACITY & ENROLMENT STATUS */}
      <section className="bg-[#0C1E36] text-white rounded-3xl p-8 md:p-12 space-y-8 border-2 border-[#B89758]/50 shadow-xl relative overflow-hidden">
        <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none">
          <NCCLogo size="xl" />
        </div>

        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-xs font-serif uppercase tracking-widest text-[#FFD700] font-bold">SANCTIONED UNIT CAPACITY & SEAT QUOTA</span>
          <h2 className="text-2xl md:text-4xl font-bold font-serif">College NCC Unit Seat Roster (67 Total Seats)</h2>
          <p className="text-xs md:text-sm text-slate-300 font-sans leading-relaxed">
            Government Engineering College Barmer operates under a strict sanctioned quota of <strong>67 Total Authorized NCC Seats</strong> for Senior Division (SD) and Senior Wing (SW) cadets.
          </p>
          <div className="w-16 h-0.5 bg-[#B89758] mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-1.5">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">26</div>
            <div className="text-xs text-slate-200 font-bold uppercase">1st Year Cadets</div>
            <p className="text-[10px] text-slate-400">26 Enrolled Seats (Basic Drill & Theory)</p>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-1.5">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">18</div>
            <div className="text-xs text-slate-200 font-bold uppercase">2nd Year Cadets</div>
            <p className="text-[10px] text-slate-400">18 Enrolled Seats ('B' Cert Batch)</p>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-1.5">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">20</div>
            <div className="text-xs text-slate-200 font-bold uppercase">3rd Year Ranks</div>
            <p className="text-[10px] text-slate-400">20 Enrolled Seats ('C' Cert / SUO Ranks)</p>
          </div>

          <div className="p-5 bg-[#8B0000]/40 rounded-2xl border border-[#FFD700]/50 space-y-1.5">
            <div className="text-3xl md:text-4xl font-bold text-emerald-400 font-serif">03</div>
            <div className="text-xs text-[#FFD700] font-bold uppercase">Open Selection Seats</div>
            <p className="text-[10px] text-slate-200">Active Enrolment Open Until DGNCC Portal Closes</p>
          </div>
        </div>

        <div className="bg-[#8B0000]/30 border border-[#B89758]/40 p-4 rounded-2xl text-xs text-slate-200 flex items-center justify-between gap-4 font-sans">
          <div className="flex items-center space-x-2">
            <Info className="w-5 h-5 text-[#FFD700] flex-shrink-0" />
            <span>
              <strong>Enrolment Notice:</strong> Selection trials for the 3 remaining open seats are actively in progress. Eligible college students can apply until official DGNCC enrolment closes.
            </span>
          </div>
          <button 
            onClick={() => onNavigate('cadets')}
            className="px-4 py-2 bg-[#B89758] text-[#0C1E36] font-serif font-bold text-xs rounded-xl whitespace-nowrap hover:bg-[#a38449]"
          >
            Check Cadet Roster →
          </button>
        </div>
      </section>

      {/* 6. OFFICIAL NOTICES & BULLETINS */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-[#8B0000]" />
            <h2 className="text-xl md:text-2xl font-bold font-serif text-[#0C1E36]">
              Official Circulars & Bulletins
            </h2>
          </div>
          <span className="text-xs bg-slate-100 text-[#0C1E36] font-bold px-3 py-1 rounded-lg border border-slate-300">
            {announcements.length} Published
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {announcements.length > 0 ? (
            announcements.slice(0, 4).map(anc => (
              <div key={anc.id} className="p-4 bg-[#FAF9F6] border-l-4 border-[#8B0000] rounded-r-xl space-y-2 border-y border-r border-slate-200">
                <div className="flex justify-between items-center text-[11px] text-slate-500">
                  <span className="font-bold text-[#8B0000] uppercase tracking-wider">{anc.priority} PRIORITY</span>
                  <span className="font-mono text-slate-600">{anc.publishDate}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0C1E36] font-serif">{anc.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{anc.content}</p>
                <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-200">Issued By: {anc.createdBy}</div>
              </div>
            ))
          ) : (
            <div className="col-span-full p-6 text-center text-xs text-slate-500 italic bg-[#FAF9F6] rounded-xl border border-dashed border-slate-300">
              No active circulars at this time.
            </div>
          )}
        </div>
      </section>

      {/* 7. ARCHIVAL DIRECTORY NAVIGATION */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button 
          onClick={() => onNavigate('camps')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <Tent className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">CATC & NIC Camps</div>
            <p className="text-[10px] text-slate-300">Annual Training & Cultural Camps</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('gallery')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <GalleryIcon className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">Media Archive</div>
            <p className="text-[10px] text-slate-300">Drill, Parade & Event Gallery</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('achievements')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <Award className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">Unit Honours</div>
            <p className="text-[10px] text-slate-300">Trophies & Medals Roster</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('documents')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <FileText className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">Forms & Circulars</div>
            <p className="text-[10px] text-slate-300">Official Downloads & Syllabus</p>
          </div>
        </button>
      </section>
    </div>
  );
};
