import React from 'react';
import { 
  Shield, 
  Award, 
  Users, 
  Tent, 
  CheckSquare, 
  Calendar, 
  ArrowRight, 
  BookOpen, 
  Bell,
  FileText,
  Image as GalleryIcon,
  GraduationCap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { storageAdapter } from '../services/storageAdapter';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { unitConfig } = useApp();
  const { hasPermission } = useAuth();

  const cadets = storageAdapter.getCadets();
  const announcements = storageAdapter.getAnnouncements().filter(a => a.isActive);
  const camps = storageAdapter.getCamps();
  const events = storageAdapter.getEvents();

  const year1Count = cadets.filter(c => c.currentYearLevel === '1st Year').length;
  const year2Count = cadets.filter(c => c.currentYearLevel === '2nd Year').length;
  const year3Count = cadets.filter(c => c.currentYearLevel === '3rd Year').length;
  const totalActive = year1Count + year2Count + year3Count;

  return (
    <div className="space-y-16 md:space-y-24 animate-fade-in pb-20">
      
      {/* 1. CINEMATIC FULL-WIDTH PHOTOGRAPHIC HERO SECTION */}
      <section className="relative min-h-[480px] md:min-h-[560px] rounded-2xl overflow-hidden shadow-xl border border-brass/40 flex items-end">
        {/* Background Ceremonial / Drill Image with Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        {/* Archival Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/80 to-transparent" />
        
        {/* Hero Content Overlay */}
        <div className="relative z-10 p-6 md:p-14 max-w-4xl space-y-4 text-parchment">
          <div className="flex items-center space-x-2 text-brass-light font-serif text-xs md:text-sm tracking-widest uppercase">
            <span className="w-8 h-px bg-brass-light" />
            <span>16 RAJASTHAN BATTALION NCC</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight text-white leading-tight">
              16 Raj BN NCC
            </h1>
            <p className="text-base md:text-xl text-brass-light font-serif font-bold">
              Government Engineering College, Barmer
            </p>
          </div>

          <p className="text-parchment/80 text-xs md:text-sm leading-relaxed max-w-2xl font-serif italic border-l-2 border-brass pl-3 py-1">
            "Unity and Discipline • एकता और अनुशासन" — Grooming disciplined, patriotic college youth into leaders of tomorrow.
          </p>

          <div className="flex items-center space-x-6 pt-3">
            <button
              onClick={() => onNavigate('cadets')}
              className="px-6 py-3 bg-brass hover:bg-brass-dark text-forest font-serif font-bold text-xs uppercase tracking-wider rounded border border-brass-light shadow-lg flex items-center space-x-2 transition-all hover:scale-105 min-h-[44px]"
            >
              <span>Explore The Unit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {hasPermission('CADET') && (
              <button
                onClick={() => onNavigate('attendance')}
                className="text-xs font-serif font-bold text-parchment hover:text-brass-light underline underline-offset-4 flex items-center space-x-1"
              >
                <span>Cadet Portal →</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. UNIT INSTITUTIONAL INTRODUCTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-serif uppercase tracking-widest text-brass-dark font-bold">
            ARCHIVAL STATEMENT & MANDATE
          </div>
          <h2 className="text-2xl md:text-4xl font-bold font-serif text-forest leading-snug">
            Fostering Character, Leadership & Dedicated National Service
          </h2>
          <div className="space-y-3 text-xs md:text-sm text-forest/80 leading-relaxed font-sans">
            <p>
              Operating under the Rajasthan Directorate, <strong>16 Rajasthan Battalion NCC</strong> at Government Engineering College Barmer serves as an institutional beacon for youth empowerment and military discipline.
            </p>
            <p>
              Cadets undergo structured training in foot drill, 0.22 rifle marksmanship, map reading, obstacle courses, national integration camps (NIC), and community disaster relief initiatives.
            </p>
          </div>
        </div>

        {/* Supporting Archival Image Framing */}
        <div className="lg:col-span-5 relative">
          <div className="border-2 border-brass/50 p-2 rounded bg-ivory shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop" 
              alt="NCC Cadets Parade Formation" 
              className="w-full h-64 md:h-72 object-cover rounded"
            />
            <div className="pt-2 px-1 text-[11px] font-serif italic text-forest/70 text-center">
              Cadet Ceremonial Drill & Parade Formation • 16 Raj BN NCC
            </div>
          </div>
        </div>
      </section>

      {/* 3. "THE LEGACY" HISTORICAL TIMELINE */}
      <section className="bg-ivory border-y border-brass/30 py-12 px-6 md:px-12 space-y-8 rounded-xl">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-serif uppercase tracking-widest text-brass-dark font-bold">HERITAGE & CHRONICLE</span>
          <h2 className="text-2xl md:text-4xl font-bold font-serif text-forest">The Unit Legacy</h2>
          <div className="w-16 h-0.5 bg-brass mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs font-sans">
          <div className="border-l-2 border-brass pl-4 space-y-1">
            <div className="text-base font-serif font-bold text-brass-dark">1948 Mandate</div>
            <div className="font-bold text-forest text-sm">NCC Act Establishment</div>
            <p className="text-forest/70 text-[11px] leading-relaxed">
              Formed under the National Cadet Corps Act of 1948 as the youth wing of the Indian Armed Forces.
            </p>
          </div>

          <div className="border-l-2 border-brass pl-4 space-y-1">
            <div className="text-base font-serif font-bold text-brass-dark">Unit Battalion</div>
            <div className="font-bold text-forest text-sm">16 Rajasthan Battalion</div>
            <p className="text-forest/70 text-[11px] leading-relaxed">
              Grooming college cadets under the motto of "Unity and Discipline (एकता और अनुशासन)".
            </p>
          </div>

          <div className="border-l-2 border-brass pl-4 space-y-1">
            <div className="text-base font-serif font-bold text-brass-dark">Current Session</div>
            <div className="font-bold text-forest text-sm">2026–27 Academic Year</div>
            <p className="text-forest/70 text-[11px] leading-relaxed">
              Active Senior Division (SD) and Senior Wing (SW) cadet cohorts enrolled in regular drill and theory.
            </p>
          </div>

          <div className="border-l-2 border-brass pl-4 space-y-1">
            <div className="text-base font-serif font-bold text-brass-dark">Strength</div>
            <div className="font-bold text-forest text-sm">{totalActive} Active Cadets</div>
            <p className="text-forest/70 text-[11px] leading-relaxed">
              Comprising 1st Year ({year1Count}), 2nd Year ({year2Count}), and 3rd Year SUO/JUO Ranks ({year3Count}).
            </p>
          </div>
        </div>
      </section>

      {/* 4. NCC TRAINING ACTIVITIES */}
      <section className="space-y-8">
        <div className="flex justify-between items-end border-b border-brass/30 pb-4">
          <div>
            <span className="text-xs font-serif uppercase tracking-widest text-brass-dark font-bold">TRAINING CURRICULUM</span>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-forest">Core Cadet Disciplines</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 bg-white border border-brass/30 p-6 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-forest text-brass-light rounded flex items-center justify-center font-serif font-bold">
              01
            </div>
            <h3 className="text-base font-serif font-bold text-forest">Drill & Ceremonials</h3>
            <p className="text-xs text-forest/80 leading-relaxed font-sans">
              Precision foot drill, arms drill, turnout inspection, and Guard of Honour commands for national events.
            </p>
          </div>

          <div className="space-y-3 bg-white border border-brass/30 p-6 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-forest text-brass-light rounded flex items-center justify-center font-serif font-bold">
              02
            </div>
            <h3 className="text-base font-serif font-bold text-forest">Marksmanship & Fieldcraft</h3>
            <p className="text-xs text-forest/80 leading-relaxed font-sans">
              0.22 Deluxe rifle target firing, map reading, compass navigation, field signals, and obstacle courses.
            </p>
          </div>

          <div className="space-y-3 bg-white border border-brass/30 p-6 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-forest text-brass-light rounded flex items-center justify-center font-serif font-bold">
              03
            </div>
            <h3 className="text-base font-serif font-bold text-forest">Camps & Social Service</h3>
            <p className="text-xs text-forest/80 leading-relaxed font-sans">
              Combined Annual Training Camps (CATC), Republic Day Parade (RDC), blood donation drives, and disaster relief.
            </p>
          </div>
        </div>
      </section>

      {/* 5. OFFICIAL BULLETINS & DOCUMENTS TABLE */}
      <section className="bg-white border border-brass/40 rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-brass/30 pb-4">
          <div>
            <span className="text-xs font-serif uppercase tracking-widest text-brass-dark font-bold">CIRCULARS</span>
            <h2 className="text-xl md:text-2xl font-bold font-serif text-forest">Unit Bulletins & Notices</h2>
          </div>
          <span className="text-xs bg-ivory text-forest font-serif border border-brass/40 px-3 py-1 rounded">
            {announcements.length} Published
          </span>
        </div>

        <div className="space-y-4 font-sans text-xs">
          {announcements.length > 0 ? (
            announcements.slice(0, 3).map(anc => (
              <div key={anc.id} className="p-4 bg-ivory border-l-4 border-brass rounded-r space-y-2">
                <div className="flex justify-between items-center text-[11px] text-forest/70">
                  <span className="font-bold text-burgundy uppercase">{anc.priority} PRIORITY</span>
                  <span className="font-mono">{anc.publishDate}</span>
                </div>
                <h3 className="text-sm font-bold text-forest font-serif">{anc.title}</h3>
                <p className="text-forest/80 leading-relaxed">{anc.content}</p>
                <div className="text-[10px] text-forest/60 pt-1">Issued By: {anc.createdBy}</div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-xs text-forest/50 italic bg-ivory rounded border border-dashed border-brass/40">
              No active unit notices at this time.
            </div>
          )}
        </div>
      </section>

      {/* 6. INSTITUTIONAL ARCHIVES REPOSITORY */}
      <section className="border-t-2 border-brass/40 pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-serif">
        <button 
          onClick={() => onNavigate('camps')}
          className="p-4 bg-forest text-parchment rounded border border-brass/40 text-left hover:bg-forest-dark transition-all space-y-1"
        >
          <div className="font-bold text-brass-light text-sm">Camp Registers →</div>
          <div className="text-[11px] text-parchment/70 font-sans">CATC, NIC, RDC Rosters</div>
        </button>

        <button 
          onClick={() => onNavigate('achievements')}
          className="p-4 bg-forest text-parchment rounded border border-brass/40 text-left hover:bg-forest-dark transition-all space-y-1"
        >
          <div className="font-bold text-brass-light text-sm">Honours & Awards →</div>
          <div className="text-[11px] text-parchment/70 font-sans">Governor & CM Medals</div>
        </button>

        <button 
          onClick={() => onNavigate('alumni')}
          className="p-4 bg-forest text-parchment rounded border border-brass/40 text-left hover:bg-forest-dark transition-all space-y-1"
        >
          <div className="font-bold text-brass-light text-sm">Veteran Alumni →</div>
          <div className="text-[11px] text-parchment/70 font-sans">Graduated Cadets</div>
        </button>

        <button 
          onClick={() => onNavigate('documents')}
          className="p-4 bg-forest text-parchment rounded border border-brass/40 text-left hover:bg-forest-dark transition-all space-y-1"
        >
          <div className="font-bold text-brass-light text-sm">Document Archive →</div>
          <div className="text-[11px] text-parchment/70 font-sans">Forms & Drill Handbooks</div>
        </button>
      </section>
    </div>
  );
};
