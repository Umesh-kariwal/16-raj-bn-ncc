import React, { useState } from 'react';
import { Tent, MapPin, Calendar, Award, Plus, ShieldCheck } from 'lucide-react';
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
            <Tent className="w-4 h-4" />
            <span>NATIONAL & COMBINED CAMPS</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-serif">NCC Camp Directory</h1>
          <p className="text-xs text-slate-500">Record of CATC, RDC, NIC, TSC, Trekking & Army Attachment camps.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2.5 bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow min-h-[44px]">
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Add New Camp Record</span>
          </button>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-xl border border-slate-200 text-xs shadow-sm">
        {['ALL', 'CATC', 'NIC', 'RDC', 'TSC', 'Army Attachment', 'Trekking', 'Shooting'].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-lg font-bold whitespace-nowrap transition-all min-h-[40px] ${
              selectedCategory === cat 
                ? 'bg-[#0a192f] text-white shadow' 
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Camps List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCamps.length > 0 ? (
          filteredCamps.map(camp => (
            <div key={camp.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
              <div className="flex justify-between items-start">
                <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase">
                  {camp.category} CAMP
                </span>
                <div className="flex items-center space-x-1 text-slate-500 text-xs font-mono font-medium">
                  <Calendar className="w-3.5 h-3.5 text-amber-700" />
                  <span>{camp.startDate} to {camp.endDate}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 font-serif">{camp.campName}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{camp.description}</p>

              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="flex items-center space-x-1.5 text-slate-800">
                  <MapPin className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
                  <span>{camp.location}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0a192f] flex-shrink-0" />
                  <span>ANO: {camp.anoIncharge}</span>
                </div>
              </div>

              {camp.achievements && (
                <div className="bg-amber-50 border border-amber-300 p-3 rounded-lg text-xs text-amber-900 flex items-center space-x-2">
                  <Award className="w-4 h-4 text-amber-700 flex-shrink-0" />
                  <span className="font-semibold">{camp.achievements}</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-xl border border-dashed border-slate-300">
            No camp records found for category: {selectedCategory}.
          </div>
        )}
      </div>
    </div>
  );
};
