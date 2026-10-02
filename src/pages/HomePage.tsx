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
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Light Hero Section — Authentic Institutional Presentation (Requirement 1 & 3) */}
      <section className="bg-[#0a192f] text-white rounded-2xl border-t-4 border-[#FF9933] shadow-lg p-6 md:p-10 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>OFFICIAL COLLEGE NCC UNIT PORTAL</span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
              {unitConfig.unitName}
            </h1>
            <p className="text-base md:text-xl text-amber-400 font-serif font-semibold">
              {unitConfig.collegeName}
            </p>
          </div>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl font-sans">
            Empowering youth through military discipline, character building, physical endurance, leadership training, and dedicated service to the Nation under the motto of <strong className="text-white italic">"Unity and Discipline"</strong>.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('cadets')}
              className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-md flex items-center space-x-2 transition-all min-h-[44px]"
            >
              <Users className="w-4 h-4" />
              <span>Explore Cadet Directory</span>
            </button>

            {hasPermission('CADET') && (
              <button
                onClick={() => onNavigate('attendance')}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center space-x-2 transition-all min-h-[44px]"
              >
                <CheckSquare className="w-4 h-4 text-amber-400" />
                <span>Attendance Portal</span>
              </button>
            )}

            <button
              onClick={() => onNavigate('about')}
              className="px-5 py-3 bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center space-x-2 transition-all min-h-[44px]"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>About NCC Unit</span>
            </button>
          </div>
        </div>
      </section>

      {/* Institutional Core Pillars Statistics (Light Cards) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-[#0a192f] font-mono">{totalActive}</div>
          <div className="text-xs text-slate-700 font-bold uppercase tracking-wider">Enrolled Cadets</div>
          <div className="text-[11px] text-slate-500">1st, 2nd & 3rd Year</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-amber-700 font-mono">{year3Count}</div>
          <div className="text-xs text-slate-700 font-bold uppercase tracking-wider">Senior Ranks</div>
          <div className="text-[11px] text-slate-500">SUO, JUO, CQMS, SGT</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-emerald-700 font-mono">{camps.length}</div>
          <div className="text-xs text-slate-700 font-bold uppercase tracking-wider">Camps Conducted</div>
          <div className="text-[11px] text-slate-500">CATC, NIC, RDC, TSC</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-stone-700 font-mono">{events.length}</div>
          <div className="text-xs text-slate-700 font-bold uppercase tracking-wider">National Events</div>
          <div className="text-[11px] text-slate-500">Social Service & Parades</div>
        </div>
      </section>

      {/* Grid: Latest Announcements & Core Values */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Official Notices & Announcements */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h3 className="text-lg font-bold text-slate-900 font-serif flex items-center space-x-2">
              <Bell className="w-5 h-5 text-amber-600" />
              <span>Latest Unit Notices & Announcements</span>
            </h3>
            <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 font-semibold px-2 py-0.5 rounded-full">
              {announcements.length} Active
            </span>
          </div>

          <div className="space-y-3">
            {announcements.length > 0 ? (
              announcements.slice(0, 3).map(anc => (
                <div key={anc.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      anc.priority === 'HIGH' ? 'bg-red-100 text-red-900 border border-red-300' : 'bg-slate-200 text-slate-800'
                    }`}>
                      {anc.priority} PRIORITY
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">{anc.publishDate}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{anc.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{anc.content}</p>
                  <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                    Published by: <span className="text-slate-800 font-semibold">{anc.createdBy}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-slate-500 italic bg-slate-50 rounded-lg border border-dashed border-slate-300">
                No active announcements published at this time.
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Institutional Values & Archives Quick Links */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
              <Shield className="w-5 h-5 text-amber-600" />
              <span>NCC Core Pillars</span>
            </h3>

            <ul className="space-y-3 text-xs text-slate-700">
              <li className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <strong className="text-[#0a192f] block font-serif text-xs uppercase mb-0.5">UNITY AND DISCIPLINE</strong>
                The foundational motto guiding every cadet in drill practice, fieldcraft, and daily conduct.
              </li>
              <li className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <strong className="text-[#0a192f] block font-serif text-xs uppercase mb-0.5">SELFLESS SERVICE</strong>
                Active participation in blood donation drives, disaster relief, and community welfare.
              </li>
            </ul>

            <button
              onClick={() => onNavigate('about')}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors min-h-[44px]"
            >
              <span>Read Unit History & Objectives</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>

          {/* Quick Access Archives Card */}
          <div className="bg-slate-900 text-white rounded-xl p-5 space-y-3 shadow-md border-t-4 border-[#FF9933]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Institutional Archives</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => onNavigate('camps')} className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-left font-medium text-slate-200 flex items-center space-x-1.5">
                <Tent className="w-3.5 h-3.5 text-amber-400" />
                <span>Camps</span>
              </button>
              <button onClick={() => onNavigate('events')} className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-left font-medium text-slate-200 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Events</span>
              </button>
              <button onClick={() => onNavigate('gallery')} className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-left font-medium text-slate-200 flex items-center space-x-1.5">
                <GalleryIcon className="w-3.5 h-3.5 text-amber-400" />
                <span>Gallery</span>
              </button>
              <button onClick={() => onNavigate('documents')} className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-left font-medium text-slate-200 flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-400" />
                <span>Documents</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
