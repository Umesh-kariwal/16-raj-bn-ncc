import React from 'react';
import { 
  Shield, 
  Award, 
  Users, 
  Tent, 
  CheckSquare, 
  Calendar, 
  ArrowRight, 
  Volume2, 
  BookOpen, 
  Bell 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { storageAdapter } from '../services/storageAdapter';

interface HomePageProps {
  onNavigate: (tab: string) => void;
  onOpenSongModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenSongModal }) => {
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
    <div className="space-y-12 animate-fade-in pb-12">
      
      {/* Hero Section — Authentic Institutional Presentation (Requirement 9) */}
      <section className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-6 md:p-12">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-red-950/80 border border-red-800/80 text-red-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5 text-red-400" />
            <span>OFFICIAL COLLEGE NCC UNIT</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
              {unitConfig.unitName}
            </h1>
            <p className="text-lg md:text-xl text-amber-400 font-serif italic">
              {unitConfig.collegeName}
            </p>
          </div>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
            Empowering youth through military discipline, character building, physical endurance, leadership training, and dedicated service to the Nation.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            {hasPermission('CADET') && (
              <button
                onClick={() => onNavigate('attendance')}
                className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg flex items-center space-x-2 transition-all"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Mark / View Attendance</span>
              </button>
            )}

            <button
              onClick={() => onNavigate('about')}
              className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center space-x-2 transition-all"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>About 16 Raj BN</span>
            </button>

            <button
              onClick={onOpenSongModal}
              className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/40 text-xs font-bold rounded-lg flex items-center space-x-2 transition-all"
            >
              <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Listen NCC Song</span>
            </button>
          </div>
        </div>
      </section>

      {/* Institutional Core Pillars Statistics */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-amber-400 font-mono">{totalActive}</div>
          <div className="text-xs text-slate-300 font-bold uppercase tracking-wider">Enrolled Cadets</div>
          <div className="text-[10px] text-slate-400">1st, 2nd & 3rd Year</div>
        </div>

        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-sky-400 font-mono">{year3Count}</div>
          <div className="text-xs text-slate-300 font-bold uppercase tracking-wider">Senior Ranks</div>
          <div className="text-[10px] text-slate-400">SUO, JUO, CQMS, Sgt</div>
        </div>

        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-emerald-400 font-mono">{camps.length}</div>
          <div className="text-xs text-slate-300 font-bold uppercase tracking-wider">Camps Conducted</div>
          <div className="text-[10px] text-slate-400">CATC, NIC, RDC, TSC</div>
        </div>

        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-center space-y-1">
          <div className="text-2xl md:text-3xl font-bold text-red-400 font-mono">{events.length}</div>
          <div className="text-xs text-slate-300 font-bold uppercase tracking-wider">National Events</div>
          <div className="text-[10px] text-slate-400">Social Service & Parades</div>
        </div>
      </section>

      {/* Grid: Latest Announcements & Training Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Official Announcements */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-white font-serif flex items-center space-x-2">
              <Bell className="w-5 h-5 text-amber-500" />
              <span>Latest Unit Notices & Announcements</span>
            </h3>
            <span className="text-xs text-amber-400 font-semibold">{announcements.length} Active</span>
          </div>

          <div className="space-y-3">
            {announcements.slice(0, 3).map(anc => (
              <div key={anc.id} className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    anc.priority === 'HIGH' ? 'bg-red-950 text-red-300 border border-red-800' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {anc.priority} PRIORITY
                  </span>
                  <span className="text-[11px] text-slate-400">{anc.publishDate}</span>
                </div>
                <h4 className="text-sm font-bold text-white">{anc.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{anc.content}</p>
                <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-900">
                  Published by: <span className="text-slate-300 font-medium">{anc.createdBy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Institutional Values */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white font-serif border-b border-slate-800 pb-3 flex items-center space-x-2">
            <Shield className="w-5 h-5 text-sky-400" />
            <span>NCC Core Values</span>
          </h3>

          <ul className="space-y-3 text-xs text-slate-300">
            <li className="bg-slate-900 p-3 rounded border border-slate-800">
              <strong className="text-amber-400 block font-serif">UNITY AND DISCIPLINE</strong>
              The foundational motto guiding every cadet in drill, fieldcraft, and daily life.
            </li>
            <li className="bg-slate-900 p-3 rounded border border-slate-800">
              <strong className="text-amber-400 block font-serif">SELFLESS SERVICE</strong>
              Active participation in blood donation drives, disaster relief, and community welfare.
            </li>
            <li className="bg-slate-900 p-3 rounded border border-slate-800">
              <strong className="text-amber-400 block font-serif">LEADERSHIP & CAMARADERIE</strong>
              Building bonds of friendship and secular harmony across all regions of India.
            </li>
          </ul>

          <button
            onClick={() => onNavigate('about')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/40 rounded text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Read Unit History & Objectives</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
