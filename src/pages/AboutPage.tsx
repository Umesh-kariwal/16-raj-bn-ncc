import React from 'react';
import { Shield, Flag, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { unitConfig } = useApp();

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Light Institutional Header Banner */}
      <div className="bg-[#0a192f] text-white rounded-xl p-6 md:p-8 space-y-3 border-t-4 border-[#FF9933] shadow-md">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Shield className="w-4 h-4" />
          <span>INSTITUTIONAL OVERVIEW & HERITAGE</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-white font-serif">
          About National Cadet Corps & {unitConfig.unitName}
        </h1>
        <p className="text-slate-300 text-xs md:text-sm max-w-3xl leading-relaxed">
          The National Cadet Corps (NCC) is the youth wing of the Indian Armed Forces. It is open to school and college students on a voluntary basis, grooming them into disciplined and patriotic citizens.
        </p>
      </div>

      {/* Grid: About NCC National Organization vs About Unit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* About NCC National Organization */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
            <Flag className="w-5 h-5 text-amber-600" />
            <span>National Cadet Corps (NCC)</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
            <p>
              Raised under the National Cadet Corps Act of 1948, the NCC has grown into one of the largest uniformed youth organizations in the world.
            </p>
            <p>
              It functions under the Ministry of Defence, headed by the Director General NCC (DGNCC) at New Delhi, with 17 State Directorates across India.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <strong className="text-[#0a192f] block font-serif text-xs uppercase">NCC Motto</strong>
              <p className="text-slate-900 font-serif text-sm italic font-bold">"Unity and Discipline" (एकता और अनुशासन)</p>
              <p className="text-slate-500 text-[11px]">
                Adopted on 23 December 1957, emphasizing secular unity and military discipline.
              </p>
            </div>
          </div>
        </div>

        {/* About 16 Raj BN NCC Unit */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
            <Shield className="w-5 h-5 text-amber-600" />
            <span>{unitConfig.unitName} Unit</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
            <p>
              <strong>16 Rajasthan Battalion NCC</strong> operates under the Rajasthan Directorate, instilling leadership and physical endurance in college cadets.
            </p>
            <p>
              Affiliated College: <strong className="text-slate-900">{unitConfig.collegeName}</strong>.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">ANO Incharge:</span>
                <span className="text-slate-900 font-bold">{unitConfig.anoName}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Headquarters Location:</span>
                <span className="text-slate-900 font-medium">{unitConfig.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Training Philosophy & Core Objectives */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 font-serif border-b border-slate-200 pb-3">
          Training Philosophy & Core Objectives
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-amber-600" />
            <h3 className="text-sm font-bold text-slate-900">Character & Leadership</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Developing camaraderie, secular outlook, spirit of adventure, and ideals of selfless service among youth.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#0a192f]" />
            <h3 className="text-sm font-bold text-slate-900">Military Training</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Imparting basic military training in drill, weapon handling, map reading, field craft, and obstacle courses.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-stone-700" />
            <h3 className="text-sm font-bold text-slate-900">Armed Forces Career</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Motivating youth to seek careers in the Indian Armed Forces (Army, Navy, Air Force) through SSB guidance and direct entry schemes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
