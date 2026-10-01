import React from 'react';
import { Shield, Award, Flag, BookOpen, Music, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AboutPageProps {
  onOpenSongModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenSongModal }) => {
  const { unitConfig } = useApp();

  return (
    <div className="space-y-10 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-xl p-6 md:p-8 space-y-3">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Shield className="w-4 h-4" />
          <span>INSTITUTIONAL OVERVIEW & HERITAGE</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-white font-serif">
          About National Cadet Corps & {unitConfig.unitName}
        </h1>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          The National Cadet Corps (NCC) is the youth wing of the Indian Armed Forces. It is open to school and college students on a voluntary basis, grooming them into disciplined and patriotic citizens.
        </p>
      </div>

      {/* Grid: About NCC vs About Unit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* About NCC National Organization */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white font-serif border-b border-slate-800 pb-3 flex items-center space-x-2">
            <Flag className="w-5 h-5 text-red-500" />
            <span>National Cadet Corps (NCC)</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              Raised under the National Cadet Corps Act of 1948, the NCC has grown into one of the largest uniformed youth organizations in the world.
            </p>
            <p>
              It functions under the Ministry of Defence, headed by the Director General NCC (DGNCC) at New Delhi, with 17 State Directorates across India.
            </p>
            <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-1.5">
              <strong className="text-amber-400 block font-serif text-sm">NCC Motto</strong>
              <p className="text-white font-serif text-base italic">"Unity and Discipline" (एकता और अनुशासन)</p>
              <p className="text-slate-400 text-[11px]">
                Adopted on 23 December 1957, emphasizing secular unity and military discipline.
              </p>
            </div>
          </div>
        </div>

        {/* About 16 Raj BN NCC Unit */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white font-serif border-b border-slate-800 pb-3 flex items-center space-x-2">
            <Shield className="w-5 h-5 text-amber-500" />
            <span>{unitConfig.unitName} Unit</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              <strong>16 Rajasthan Battalion NCC</strong> operates under the Rajasthan Directorate, instilling leadership and physical endurance in college cadets.
            </p>
            <p>
              Affiliated College: <strong className="text-white">{unitConfig.collegeName}</strong>.
            </p>
            <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">ANO Incharge:</span>
                <span className="text-amber-400 font-bold">{unitConfig.anoName}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Headquarters Location:</span>
                <span className="text-white font-medium">{unitConfig.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Training Philosophy & Objectives */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 md:p-8 space-y-6">
        <h2 className="text-xl font-bold text-white font-serif border-b border-slate-800 pb-3">
          Training Philosophy & Core Objectives
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-amber-500" />
            <h3 className="text-sm font-bold text-white">Character & Leadership</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Developing camaraderie, secular outlook, spirit of adventure, and ideals of selfless service among youth.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-sky-400" />
            <h3 className="text-sm font-bold text-white">Military Training</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Imparting basic military training in drill, weapon handling, map reading, field craft, and obstacle courses.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-red-500" />
            <h3 className="text-sm font-bold text-white">Armed Forces Career</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Motivating youth to seek careers in the Indian Armed Forces (Army, Navy, Air Force) through SSB guidance and direct entry schemes.
            </p>
          </div>
        </div>
      </div>

      {/* Official NCC Song Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-sky-950 border border-amber-500/40 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-lg font-bold text-white font-serif">Official NCC Anthem — Hum Sab Bharatiya Hain</h3>
          <p className="text-xs text-slate-300">Listen to the official audio track and view full Hindi/English lyrics</p>
        </div>
        <button
          onClick={onOpenSongModal}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-2 shadow-lg transition-colors flex-shrink-0"
        >
          <Music className="w-4 h-4" />
          <span>Play Official Song</span>
        </button>
      </div>
    </div>
  );
};
