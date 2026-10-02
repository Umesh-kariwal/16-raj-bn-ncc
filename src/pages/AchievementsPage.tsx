import React, { useState } from 'react';
import { Award, Trophy, Medal, Shield } from 'lucide-react';
import { Achievement } from '../types';
import { storageAdapter } from '../services/storageAdapter';

export const AchievementsPage: React.FC = () => {
  const [achievements] = useState<Achievement[]>(() => storageAdapter.getAchievements());

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
        <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
          <Trophy className="w-4 h-4" />
          <span>HONOURS & AWARDS</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 font-serif">Unit & Cadet Achievements</h1>
        <p className="text-xs text-slate-600">Institutional trophies, shooting medals, and Governor/Chief Minister Commendation Cards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map(ach => (
          <div key={ach.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center text-xs">
              <span className="bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded font-bold uppercase">
                {ach.category} AWARD
              </span>
              <span className="text-slate-500 font-mono text-xs">{ach.achievementDate}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-serif">{ach.title}</h3>
            <p className="text-xs text-slate-700 leading-relaxed">{ach.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
