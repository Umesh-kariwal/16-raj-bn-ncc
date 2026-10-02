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
    <div className="space-y-12 md:space-y-16 animate-fade-in pb-16">
      
      {/* 1. GRAND HERO BANNER — Prestigious Institutional Identity */}
      <section className="bg-gradient-to-br from-[#0a192f] via-[#0d213f] to-[#061122] text-white rounded-3xl border-t-4 border-[#FF9933] shadow-xl p-8 md:p-14 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-6">
          
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            <Shield className="w-4 h-4 text-amber-400" />
            <span>OFFICIAL NCC UNIT PORTAL • 16 RAJASTHAN BATTALION</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white font-serif tracking-tight leading-tight">
              {unitConfig.unitName}
            </h1>
            <p className="text-lg md:text-2xl text-amber-400 font-serif font-bold">
              {unitConfig.collegeName}
            </p>
          </div>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl font-sans">
            Empowering college youth through military discipline, character building, physical endurance, leadership training, and dedicated service to the Nation under the motto of <strong className="text-white italic font-serif">"Unity and Discipline (एकता और अनुशासन)"</strong>.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => onNavigate('cadets')}
              className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center space-x-2 transition-all hover:scale-[1.02] active:scale-[0.98] min-h-[48px]"
            >
              <Users className="w-4 h-4" />
              <span>Explore Cadet Directory ({totalActive})</span>
            </button>

            {hasPermission('CADET') && (
              <button
                onClick={() => onNavigate('attendance')}
                className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center space-x-2 transition-all hover:scale-[1.02] min-h-[48px]"
              >
                <CheckSquare className="w-4 h-4 text-amber-400" />
                <span>Parade Attendance Portal</span>
              </button>
            )}

            <button
              onClick={() => onNavigate('about')}
              className="px-6 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center space-x-2 transition-all hover:scale-[1.02] min-h-[48px]"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Unit History & Mandate</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. KEY INSTITUTIONAL IMPACT METRICS */}
      <section className="space-y-4">
        <div className="flex justify-between items-end border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-serif">Unit Strength & Capacity</h2>
            <p className="text-xs text-slate-500 mt-0.5">Live metrics across Senior Division (SD) and Senior Wing (SW) cadet cohorts.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-2">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Enrolled Cadets</span>
              <Users className="w-6 h-6 text-navy-800" />
            </div>
            <div className="text-3xl md:text-4xl font-extrabold text-slate-900 font-mono">{totalActive}</div>
            <div className="text-xs text-slate-500 pt-1 border-t border-slate-100 flex justify-between">
              <span>1st: <strong>{year1Count}</strong></span>
              <span>2nd: <strong>{year2Count}</strong></span>
              <span>3rd: <strong>{year3Count}</strong></span>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-2">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Senior Ranks</span>
              <Award className="w-6 h-6 text-amber-600" />
            </div>
            <div className="text-3xl md:text-4xl font-extrabold text-amber-700 font-mono">{year3Count}</div>
            <p className="text-xs text-slate-500 pt-1 border-t border-slate-100">SUO, JUO, CQMS, SGT Leadership</p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-2">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Camps Conducted</span>
              <Tent className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-3xl md:text-4xl font-extrabold text-emerald-800 font-mono">{camps.length}</div>
            <p className="text-xs text-slate-500 pt-1 border-t border-slate-100">CATC, NIC, RDC, TSC Training</p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-2">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">National Events</span>
              <Calendar className="w-6 h-6 text-rose-600" />
            </div>
            <div className="text-3xl md:text-4xl font-extrabold text-slate-800 font-mono">{events.length}</div>
            <p className="text-xs text-slate-500 pt-1 border-t border-slate-100">Social Service & Ceremonial Parades</p>
          </div>
        </div>
      </section>

      {/* 3. OFFICIAL BULLETINS & ANNOUNCEMENTS */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-serif flex items-center space-x-2.5">
              <Bell className="w-6 h-6 text-amber-600" />
              <span>Official Unit Bulletins & Circulars</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Authoritative notices issued by the Battalion Commanding Officer & ANO Incharge.</p>
          </div>
          <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 font-bold px-3 py-1 rounded-full">
            {announcements.length} Active Circulars
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.length > 0 ? (
            announcements.slice(0, 4).map(anc => (
              <div key={anc.id} className="bg-slate-50/80 p-5 rounded-xl border border-slate-200 space-y-3 flex flex-col justify-between shadow-xs">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      anc.priority === 'HIGH' ? 'bg-red-100 text-red-900 border border-red-300' : 'bg-slate-200 text-slate-800'
                    }`}>
                      {anc.priority} PRIORITY
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{anc.publishDate}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{anc.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{anc.content}</p>
                </div>
                <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/80 flex justify-between">
                  <span>Issued By: <strong className="text-slate-800">{anc.createdBy}</strong></span>
                  <span>Target: <strong className="text-slate-800">{anc.targetRole}</strong></span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 p-8 text-center text-xs text-slate-500 italic bg-slate-50 rounded-xl border border-dashed border-slate-300">
              No active unit circulars published at this time.
            </div>
          )}
        </div>
      </section>

      {/* 4. FOUR CORE PILLARS OF NCC TRAINING */}
      <section className="space-y-6">
        <div className="text-center space-y-1 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-serif">Pillars of NCC Cadet Development</h2>
          <p className="text-xs text-slate-600">Standardized training modules conducted under institutional guidance.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-900 rounded-xl flex items-center justify-center border border-amber-300">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-serif">Character & Discipline</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Instilling integrity, punctuality, camaraderie, and military decorum in every parade session.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center border border-slate-300">
              <CheckSquare className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-serif">Drill & Ceremonials</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mastering foot drill, arms drill, ceremonial parade precision, and guard of honour commands.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-900 rounded-xl flex items-center justify-center border border-emerald-300">
              <Tent className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-serif">Adventure & Firing</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Obstacle training, 0.22 Deluxe rifle firing practice, map reading, and outdoor camp life.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 bg-rose-100 text-rose-900 rounded-xl flex items-center justify-center border border-rose-300">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-serif">Social Service</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Blood donation drives, tree plantation campaigns, disaster management support, and community aid.
            </p>
          </div>
        </div>
      </section>

      {/* 5. DIRECT ACCESS DIGITAL ARCHIVES GRID */}
      <section className="bg-[#0a192f] text-white rounded-2xl p-8 border-t-4 border-[#FF9933] shadow-lg space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-xl font-bold font-serif text-white">Digital Unit Archives & Repositories</h3>
            <p className="text-xs text-slate-300">Direct access to historical camp rosters, achievements, alumni, and controlled documents.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <button 
            onClick={() => onNavigate('camps')} 
            className="p-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl text-left space-y-2 transition-all group"
          >
            <Tent className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white text-sm">Camp Registers</div>
            <div className="text-[11px] text-slate-400">CATC, NIC, RDC Rosters</div>
          </button>

          <button 
            onClick={() => onNavigate('achievements')} 
            className="p-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl text-left space-y-2 transition-all group"
          >
            <Award className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white text-sm">Honours & Awards</div>
            <div className="text-[11px] text-slate-400">Governor & CM Medals</div>
          </button>

          <button 
            onClick={() => onNavigate('alumni')} 
            className="p-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl text-left space-y-2 transition-all group"
          >
            <GraduationCap className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white text-sm">Veteran Alumni</div>
            <div className="text-[11px] text-slate-400">Graduated Cadets Directory</div>
          </button>

          <button 
            onClick={() => onNavigate('documents')} 
            className="p-4 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl text-left space-y-2 transition-all group"
          >
            <FileText className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-white text-sm">Document Archive</div>
            <div className="text-[11px] text-slate-400">Forms & Drill Handbooks</div>
          </button>
        </div>
      </section>
    </div>
  );
};
