import React, { useState } from 'react';
import { Tent, MapPin, Calendar, Award, Plus, ShieldCheck } from 'lucide-react';
import { Camp } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';
import { NCCLogo } from '../components/NCCLogo';

export const CampsPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [camps] = useState<Camp[]>(() => storageAdapter.getCamps());
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredCamps = selectedCategory === 'ALL' 
    ? camps 
    : camps.filter(c => c.category === selectedCategory);

  const getCampImage = (category: string) => {
    switch (category) {
      case 'CATC':
        return 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80';
      case 'RDC':
        return 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80';
      case 'NIC':
        return 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80';
      default:
        return 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#8B0000] font-bold text-xs uppercase tracking-wider font-serif">
            <Tent className="w-4 h-4 text-[#B89758]" />
            <span>NATIONAL & COMBINED ANNUAL CAMPS</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0C1E36] font-serif">NCC Camp Directory</h1>
          <p className="text-xs text-slate-500">Official archive of CATC, RDC, NIC, TSC, Trekking & Army Attachment camps.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow min-h-[44px] border border-[#B89758]">
            <Plus className="w-4 h-4 text-[#FFD700]" />
            <span>Add New Camp Record</span>
          </button>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs shadow-sm">
        {['ALL', 'CATC', 'NIC', 'RDC', 'TSC', 'Army Attachment', 'Trekking', 'Shooting'].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all min-h-[40px] font-serif ${
              selectedCategory === cat 
                ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Camps List Grid with Real Photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCamps.length > 0 ? (
          filteredCamps.map(camp => (
            <div key={camp.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Camp Cover Image */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img 
                    src={getCampImage(camp.category)} 
                    alt={camp.campName} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#8B0000] text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase border border-[#B89758]/50">
                    {camp.category} CAMP
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#0C1E36]/90 text-[#FFD700] text-[10px] font-mono font-bold px-2.5 py-1 rounded-md border border-[#B89758]/50">
                    {camp.startDate} to {camp.endDate}
                  </div>
                </div>

                <div className="px-6 space-y-2">
                  <h3 className="text-lg font-bold text-[#0C1E36] font-serif">{camp.campName}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{camp.description}</p>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-[#FAF9F6] p-3 rounded-xl border border-slate-200 font-sans">
                    <div className="flex items-center space-x-1.5 text-slate-800">
                      <MapPin className="w-3.5 h-3.5 text-[#B89758] flex-shrink-0" />
                      <span>{camp.location}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-800">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0C1E36] flex-shrink-0" />
                      <span>ANO: {camp.anoIncharge}</span>
                    </div>
                  </div>
                </div>
              </div>

              {camp.achievements && (
                <div className="mx-6 mb-6 bg-[#FAF9F6] border border-[#B89758]/60 p-3 rounded-xl text-xs text-[#8B0000] flex items-center space-x-2">
                  <Award className="w-4 h-4 text-[#B89758] flex-shrink-0" />
                  <span className="font-bold font-serif">{camp.achievements}</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-2xl border border-dashed border-slate-300">
            No camp records found for category: {selectedCategory}.
          </div>
        )}
      </div>
    </div>
  );
};
