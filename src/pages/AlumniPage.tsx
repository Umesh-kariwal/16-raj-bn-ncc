import React, { useState } from 'react';
import { GraduationCap, Award, Briefcase, Heart } from 'lucide-react';
import { AlumniRecord } from '../types';
import { storageAdapter } from '../services/storageAdapter';

export const AlumniPage: React.FC = () => {
  const [alumni] = useState<AlumniRecord[]>(() => storageAdapter.getAlumni());

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
        <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" />
          <span>VETERAN CADET ARCHIVE</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 font-serif">Graduated Alumni Cadets</h1>
        <p className="text-xs text-slate-600">Honoring past senior officers and cadets who served 16 Raj BN NCC.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {alumni.map(alm => (
          <div key={alm.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm flex flex-col md:flex-row gap-4 items-start">
            {alm.photographUrl && (
              <img src={alm.photographUrl} alt={alm.fullName} className="w-24 h-24 rounded-xl object-cover border-2 border-slate-200 flex-shrink-0" />
            )}
            <div className="space-y-2 flex-grow">
              <div className="flex justify-between items-start">
                <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                  Batch {alm.batchSession}
                </span>
                <span className="text-xs font-bold text-slate-700">{alm.rank}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">{alm.fullName}</h3>
              
              <div className="text-xs text-slate-700 flex items-center space-x-1.5">
                <Briefcase className="w-3.5 h-3.5 text-navy-800" />
                <span>{alm.currentProfession}</span>
              </div>

              {alm.majorAchievements && (
                <div className="text-xs text-amber-950 bg-amber-50 border border-amber-200 p-2 rounded">
                  <Award className="w-3.5 h-3.5 inline mr-1 text-amber-700" />
                  {alm.majorAchievements}
                </div>
              )}

              {alm.memories && (
                <p className="text-xs text-slate-600 italic pt-1 font-serif">
                  "{alm.memories}"
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
