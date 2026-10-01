import React, { useState } from 'react';
import { Award, Trophy, Medal, Shield } from 'lucide-react';
import { Achievement } from '../types';
import { storageAdapter } from '../services/storageAdapter';

export const AchievementsPage: React.FC = () => {
  const [achievements] = useState<Achievement[]>(() => storageAdapter.getAchievements());

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-1">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Trophy className="w-4 h-4" />
          <span>HONOURS & AWARDS</span>
        </div>
        <h1 className="text-2xl font-bold text-white font-serif">Unit & Cadet Achievements</h1>
        <p className="text-xs text-slate-400">Institutional trophies, shooting medals, and Governor/Chief Minister Commendation Cards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map(ach => (
          <div key={ach.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3 shadow-xl">
            <div className="flex justify-between items-center text-xs">
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 px-2 py-0.5 rounded font-bold uppercase">
                {ach.category} AWARD
              </span>
              <span className="text-slate-400 font-mono">{ach.achievementDate}</span>
            </div>
            <h3 className="text-lg font-bold text-white font-serif">{ach.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{ach.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
