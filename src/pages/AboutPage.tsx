import React from 'react';
import { Shield, Flag, CheckCircle2, Target, Award, Users, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NCCLogo } from '../components/NCCLogo';

export const AboutPage: React.FC = () => {
  const { unitConfig } = useApp();

  return (
    <div className="space-y-8 md:space-y-12 animate-fade-in pb-12">
      
      {/* Light Institutional Header Banner with NCC Logo */}
      <div className="bg-[#0C1E36] text-white rounded-2xl p-6 md:p-10 space-y-4 border-b-4 border-[#B89758] shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-[#FFD700] font-bold text-xs uppercase tracking-widest font-serif">
              <Shield className="w-4 h-4" />
              <span>INSTITUTIONAL HERITAGE & MANDATE</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white font-serif">
              About National Cadet Corps & {unitConfig.unitName}
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-3xl leading-relaxed">
              The National Cadet Corps (NCC) is the youth wing of the Indian Armed Forces. It is open to school and college students on a voluntary basis, grooming them into disciplined and patriotic citizens.
            </p>
          </div>
          <NCCLogo size="xl" showText={false} className="hidden md:flex flex-shrink-0" />
        </div>
      </div>

      {/* Grid: About NCC National Organization vs About Unit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* About NCC National Organization */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-bold text-[#0C1E36] font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
            <Flag className="w-5 h-5 text-[#8B0000]" />
            <span>National Cadet Corps (NCC)</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
            <p>
              Raised under the National Cadet Corps Act of 1948, the NCC has grown into one of the largest uniformed youth organizations in the world.
            </p>
            <p>
              It functions under the Ministry of Defence, headed by the Director General NCC (DGNCC) at New Delhi, with 17 State Directorates across India.
            </p>
            <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-200 space-y-1">
              <strong className="text-[#0C1E36] block font-serif text-xs uppercase tracking-wider">NCC Motto</strong>
              <p className="text-[#8B0000] font-serif text-base italic font-bold">"Unity and Discipline" (एकता और अनुशासन)</p>
              <p className="text-slate-500 text-[11px]">
                Adopted on 23 December 1957, emphasizing secular unity, military discipline, and national integration.
              </p>
            </div>
          </div>
        </div>

        {/* About 16 Raj BN NCC Unit */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-bold text-[#0C1E36] font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
            <Shield className="w-5 h-5 text-[#8B0000]" />
            <span>{unitConfig.unitName} Unit</span>
          </h2>
          <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
            <p>
              <strong>16 Rajasthan Battalion NCC</strong> operates under the Rajasthan Directorate, instilling leadership, marksmanship, and physical endurance in college cadets.
            </p>
            <p>
              Affiliated Institution: <strong className="text-[#0C1E36]">{unitConfig.collegeName}</strong>.
            </p>
            <div className="bg-[#FAF9F6] p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">ANO Incharge:</span>
                <span className="text-[#0C1E36] font-bold">{unitConfig.anoName}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Headquarters Location:</span>
                <span className="text-slate-900 font-medium">{unitConfig.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Training Disciplines & Armed Forces Entry */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#0C1E36] font-serif border-b border-slate-200 pb-3">
          Training Pillars & Armed Forces Career
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FAF9F6] p-5 rounded-xl border border-slate-200 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#8B0000]" />
            <h3 className="text-sm font-bold text-[#0C1E36]">Character & Leadership</h3>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              Developing camaraderie, secular outlook, spirit of adventure, and ideals of selfless service among youth.
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-5 rounded-xl border border-slate-200 space-y-2">
            <Target className="w-6 h-6 text-[#0C1E36]" />
            <h3 className="text-sm font-bold text-[#0C1E36]">Military & Weapons Instruction</h3>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              Imparting military training in foot drill, 0.22 rifle firing, 7.62 SLR assembly, map reading, and obstacle courses.
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-5 rounded-xl border border-slate-200 space-y-2">
            <Award className="w-6 h-6 text-[#B89758]" />
            <h3 className="text-sm font-bold text-[#0C1E36]">Armed Forces Commission</h3>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              Motivating youth to seek careers in the Indian Armed Forces (Army, Navy, Air Force) through NCC Special Entry Scheme (No CDS Written Exam).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
