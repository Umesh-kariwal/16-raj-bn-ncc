import React, { useState } from 'react';
import { 
  Tent, 
  MapPin, 
  Calendar, 
  Award, 
  Plus, 
  ShieldCheck, 
  RotateCw, 
  CheckCircle2, 
  Clock, 
  Zap, 
  BookOpen, 
  Compass, 
  ChevronRight,
  Flame,
  Info
} from 'lucide-react';
import { Camp } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';
import { NCCLogo } from '../components/NCCLogo';

export const CampsPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [camps] = useState<Camp[]>(() => storageAdapter.getCamps());
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  
  // State for flipped card IDs
  const [flippedCampIds, setFlippedCampIds] = useState<string[]>([]);

  const filteredCamps = selectedCategory === 'ALL' 
    ? camps 
    : camps.filter(c => c.category === selectedCategory);

  const toggleFlipCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFlippedCampIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const getCampGradient = (category: string) => {
    switch (category) {
      case 'CATC':
        return 'from-[#0C1E36] to-slate-900';
      case 'RDC':
        return 'from-[#8B0000] via-[#0C1E36] to-slate-950';
      case 'NIC':
        return 'from-[#0C1E36] via-[#B89758] to-slate-900';
      case 'TSC':
        return 'from-[#0C1E36] via-[#8B0000] to-slate-900';
      case 'Trekking':
        return 'from-emerald-950 via-[#0C1E36] to-slate-900';
      case 'Army Attachment':
        return 'from-[#8B0000] to-[#0C1E36]';
      default:
        return 'from-[#0C1E36] to-slate-900';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#8B0000] font-bold text-xs uppercase tracking-wider font-serif">
            <Tent className="w-4 h-4 text-[#B89758]" />
            <span>INTERACTIVE FLIP CARDS • NATIONAL & ANNUAL CAMPS</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0C1E36] font-serif">NCC Camp Expeditions Directory</h1>
          <p className="text-xs text-slate-500">Click any card to flip and view complete syllabus, SSB benefits, daily routine & cadet privileges.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow min-h-[44px] border border-[#B89758]">
            <Plus className="w-4 h-4 text-[#FFD700]" />
            <span>Add New Camp Record</span>
          </button>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2.5 rounded-2xl border border-slate-200 text-xs shadow-sm">
        {['ALL', 'ATC', 'CATC', 'NIC', 'RDC', 'TSC', 'YEP', 'Army Attachment', 'Trekking'].map(cat => (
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

      {/* Interactive 3D Flip Camp Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCamps.length > 0 ? (
          filteredCamps.map(camp => {
            const isFlipped = flippedCampIds.includes(camp.id);
            return (
              <div 
                key={camp.id} 
                className="group h-[520px] [perspective:1000px] cursor-pointer"
                onClick={(e) => toggleFlipCard(camp.id, e)}
              >
                <div 
                  className={`relative h-full w-full rounded-2xl transition-all duration-700 [transform-style:preserve-3d] shadow-sm hover:shadow-md ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                >
                  
                  {/* FRONT FACE OF CARD */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl bg-white border border-slate-200 [backface-visibility:hidden] p-5 flex flex-col justify-between overflow-hidden">
                    <div className="space-y-4">
                      
                      {/* Top Custom Visual Banner */}
                      <div className={`relative aspect-video rounded-xl bg-gradient-to-br ${getCampGradient(camp.category)} border border-[#B89758]/40 p-5 flex flex-col justify-between text-white overflow-hidden shadow-xs`}>
                        <div className="flex items-center justify-between">
                          <NCCLogo size="sm" />
                          <span className="text-[10px] font-mono font-bold bg-[#8B0000] text-white px-2.5 py-0.5 rounded-md border border-[#B89758]/50 uppercase">
                            {camp.category} CAMP
                          </span>
                        </div>

                        <div className="space-y-0.5">
                          <div className="text-sm font-bold font-serif text-[#FFD700] line-clamp-1">{camp.campName}</div>
                          <div className="text-[10px] text-slate-300 font-sans flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-[#B89758]" />
                            <span>{camp.location}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-300 pt-1 border-t border-white/10">
                          <span>{camp.startDate}</span>
                          <span>to {camp.endDate}</span>
                        </div>
                      </div>

                      {/* Camp Title & Location */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold font-serif text-[#8B0000] bg-[#8B0000]/10 px-2 py-0.5 rounded">
                            {camp.campLevel || 'National Camp'}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 font-bold">
                            ANO: {camp.anoIncharge}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-[#0C1E36] font-serif leading-snug">{camp.campName}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans line-clamp-3">
                          {camp.description}
                        </p>
                      </div>

                      {/* Achievements Badge if present */}
                      {camp.achievements && (
                        <div className="bg-[#FAF9F6] border border-[#B89758]/60 p-2.5 rounded-xl text-[11px] text-[#8B0000] flex items-center space-x-2">
                          <Award className="w-4 h-4 text-[#B89758] flex-shrink-0" />
                          <span className="font-bold font-serif line-clamp-1">{camp.achievements}</span>
                        </div>
                      )}
                    </div>

                    {/* Bottom Action: Flip Button */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-sans italic">Click card to view syllabus & benefits</span>
                      <button 
                        onClick={(e) => toggleFlipCard(camp.id, e)}
                        className="px-3.5 py-1.5 bg-[#0C1E36] hover:bg-slate-900 text-[#FFD700] font-serif font-bold text-xs rounded-lg flex items-center space-x-1 border border-[#B89758]"
                      >
                        <span>Flip Details</span>
                        <RotateCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* BACK FACE OF CARD (FLIPPED VIEW) */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#0C1E36] text-white border-2 border-[#B89758] [transform:rotateY(180deg)] [backface-visibility:hidden] p-5 flex flex-col justify-between overflow-y-auto">
                    <div className="space-y-3">
                      
                      {/* Back Header */}
                      <div className="flex justify-between items-center border-b border-slate-700 pb-2.5">
                        <div className="flex items-center space-x-1.5">
                          <BookOpen className="w-4 h-4 text-[#FFD700]" />
                          <span className="font-bold font-serif text-xs text-[#FFD700] uppercase tracking-wider">
                            CAMP SYLLABUS & BENEFITS
                          </span>
                        </div>
                        <button 
                          onClick={(e) => toggleFlipCard(camp.id, e)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <RotateCw className="w-4 h-4 text-[#FFD700]" />
                        </button>
                      </div>

                      {/* Camp Level Badge */}
                      <div className="text-xs font-serif font-bold text-[#FFD700]">
                        Level: <span className="text-white font-sans font-normal">{camp.campLevel || 'All-India Directorate Level'}</span>
                      </div>

                      {/* What is Taught / Syllabus */}
                      <div className="space-y-1">
                        <div className="text-[11px] font-serif font-bold text-[#B89758] uppercase">What Cadets Learn:</div>
                        <ul className="space-y-1 text-[11px] text-slate-200">
                          {camp.syllabus ? (
                            camp.syllabus.map((s, idx) => (
                              <li key={idx} className="flex items-start space-x-1.5">
                                <CheckCircle2 className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                                <span>{s}</span>
                              </li>
                            ))
                          ) : (
                            <li className="flex items-start space-x-1.5">
                              <CheckCircle2 className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                              <span>Factual Military Instruction & Tactical Training</span>
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* Cadet Benefits */}
                      <div className="space-y-1 pt-1 border-t border-slate-700">
                        <div className="text-[11px] font-serif font-bold text-[#B89758] uppercase">Cadet Career Benefits:</div>
                        <ul className="space-y-1 text-[11px] text-slate-200">
                          {camp.benefits ? (
                            camp.benefits.map((b, idx) => (
                              <li key={idx} className="flex items-start space-x-1.5">
                                <Zap className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))
                          ) : (
                            <li className="flex items-start space-x-1.5">
                              <Zap className="w-3 h-3 text-[#FFD700] flex-shrink-0 mt-0.5" />
                              <span>Qualifies cadet for 'B' & 'C' Certificate Exams and SSB Entry</span>
                            </li>
                          )}
                        </ul>
                      </div>

                      {/* Daily Schedule */}
                      {camp.dailySchedule && (
                        <div className="space-y-1 pt-1 border-t border-slate-700 text-[10px]">
                          <div className="font-serif font-bold text-[#B89758] uppercase flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-[#FFD700]" />
                            <span>Daily Routine:</span>
                          </div>
                          <p className="text-slate-300 leading-tight font-sans italic">{camp.dailySchedule}</p>
                        </div>
                      )}
                    </div>

                    {/* Bottom Action: Flip Back */}
                    <div className="pt-3 border-t border-slate-700 flex justify-between items-center">
                      <span className="text-[10px] text-slate-400 italic">Tap to return to overview</span>
                      <button 
                        onClick={(e) => toggleFlipCard(camp.id, e)}
                        className="px-3.5 py-1.5 bg-[#8B0000] hover:bg-[#700000] text-white font-serif font-bold text-xs rounded-lg flex items-center space-x-1 border border-[#B89758]"
                      >
                        <span>Flip Back ↺</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-2xl border border-dashed border-slate-300">
            No camp records found for category: {selectedCategory}.
          </div>
        )}
      </div>
    </div>
  );
};
