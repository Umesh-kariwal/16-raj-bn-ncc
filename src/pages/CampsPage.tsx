import React, { useState } from 'react';
import { Tent, MapPin, Calendar, Award, Users, Plus, ShieldCheck } from 'lucide-react';
import { Camp } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';

export const CampsPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [camps] = useState<Camp[]>(() => storageAdapter.getCamps());
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredCamps = selectedCategory === 'ALL' 
    ? camps 
    : camps.filter(c => c.category === selectedCategory);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 p-6 rounded-xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <Tent className="w-4 h-4" />
            <span>NATIONAL & COMBINED CAMPS</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-serif">NCC Camp Directory</h1>
          <p className="text-xs text-slate-400">Record of CATC, RDC, NIC, TSC, Trekking & Army Attachment camps.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow">
            <Plus className="w-4 h-4" />
            <span>Add New Camp Record</span>
          </button>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex overflow-x-auto space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800 text-xs">
        {['ALL', 'CATC', 'NIC', 'RDC', 'TSC', 'Army Attachment', 'Trekking', 'Shooting'].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat 
                ? 'bg-amber-500 text-slate-950 shadow' 
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Camps List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCamps.map(camp => (
          <div key={camp.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <span className="bg-red-950/80 text-red-300 border border-red-800/80 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                {camp.category} CAMP
              </span>
              <div className="flex items-center space-x-1 text-slate-400 text-xs font-mono">
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                <span>{camp.startDate} to {camp.endDate}</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white font-serif">{camp.campName}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{camp.description}</p>

            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded border border-slate-800/80">
              <div className="flex items-center space-x-1.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>{camp.location}</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                <span>ANO: {camp.anoIncharge}</span>
              </div>
            </div>

            {camp.achievements && (
              <div className="bg-amber-950/40 border border-amber-800/60 p-2.5 rounded text-xs text-amber-300 flex items-center space-x-2">
                <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{camp.achievements}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
