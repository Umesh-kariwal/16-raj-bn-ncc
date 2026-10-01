import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus, 
  Award, 
  ArrowUpRight, 
  ShieldCheck, 
  GraduationCap, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Droplet 
} from 'lucide-react';
import { Cadet, YearLevel } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';

export const CadetsPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [cadets, setCadets] = useState<Cadet[]>(() => storageAdapter.getCadets());
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showPromoteModal, setShowPromoteModal] = useState<boolean>(false);
  const [selectedCadetIds, setSelectedCadetIds] = useState<string[]>([]);
  const [targetPromotionYear, setTargetPromotionYear] = useState<'2nd Year' | '3rd Year' | 'Alumni'>('2nd Year');

  const filteredCadets = cadets.filter(c => {
    const matchesYear = selectedYear === 'ALL' || c.currentYearLevel === selectedYear;
    const matchesSearch = 
      c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.regimentalNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.rank.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesYear && matchesSearch;
  });

  const handleToggleSelectCadet = (id: string) => {
    setSelectedCadetIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleExecutePromotion = () => {
    if (selectedCadetIds.length === 0) return;
    storageAdapter.promoteCadets(selectedCadetIds, targetPromotionYear);
    setCadets(storageAdapter.getCadets());
    setSelectedCadetIds([]);
    setShowPromoteModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 p-6 rounded-xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>CADET ROSTER MANAGEMENT</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-serif">Cadet Master Directory</h1>
          <p className="text-xs text-slate-400">View active cadets by year level, ranks, and historical batch promotions.</p>
        </div>

        {hasPermission('ADMIN') && (
          <div className="flex space-x-2">
            <button
              onClick={() => setShowPromoteModal(true)}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Promote Selected Cadets</span>
            </button>
          </div>
        )}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        
        {/* Search input */}
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by Cadet Name, Regimental No (e.g. RJ/24/SD/A...), Rank..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Year Filter Tabs */}
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-medium"
        >
          <option value="ALL">All Enrolled Year Levels ({cadets.length})</option>
          <option value="1st Year">1st Year Cadets ({cadets.filter(c=>c.currentYearLevel==='1st Year').length})</option>
          <option value="2nd Year">2nd Year Cadets ({cadets.filter(c=>c.currentYearLevel==='2nd Year').length})</option>
          <option value="3rd Year">3rd Year Cadets ({cadets.filter(c=>c.currentYearLevel==='3rd Year').length})</option>
          <option value="Alumni">Graduated Alumni ({cadets.filter(c=>c.currentYearLevel==='Alumni').length})</option>
        </select>
      </div>

      {/* Cadet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCadets.map(cadet => {
          const isSelected = selectedCadetIds.includes(cadet.id);
          return (
            <div 
              key={cadet.id}
              className={`bg-slate-900 border rounded-xl p-5 space-y-3 transition-all relative ${
                isSelected ? 'border-amber-500 bg-slate-900/90 shadow-xl' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Promotion Checkbox for Admins */}
              {hasPermission('ADMIN') && (
                <div className="absolute top-4 right-4">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleToggleSelectCadet(cadet.id)}
                    className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                  />
                </div>
              )}

              {/* Cadet Header */}
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-amber-400 text-lg flex-shrink-0">
                  {cadet.fullName.charAt(0)}
                </div>
                <div className="space-y-0.5 pr-6">
                  <div className="flex items-center space-x-1.5">
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {cadet.rank}
                    </span>
                    <span className="text-slate-400 text-[11px] font-semibold">{cadet.currentYearLevel}</span>
                  </div>
                  <h3 className="font-bold text-white text-sm line-clamp-1">{cadet.fullName}</h3>
                  <div className="text-amber-400 font-mono text-xs font-semibold">{cadet.regimentalNo}</div>
                </div>
              </div>

              {/* Cadet Attributes Grid */}
              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-950 p-2.5 rounded border border-slate-800/80">
                <div>
                  <span className="text-slate-400 block">Company / Coy:</span>
                  <span className="text-slate-200 font-medium">{cadet.company}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Blood Group:</span>
                  <span className="text-red-400 font-bold flex items-center">
                    <Droplet className="w-3 h-3 mr-0.5 fill-red-500" />
                    {cadet.bloodGroup}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Joining Session:</span>
                  <span className="text-slate-200 font-medium">{cadet.joiningYear}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Overall Attendance:</span>
                  <span className="text-emerald-400 font-bold">{cadet.overallAttendancePercentage ?? 90}%</span>
                </div>
              </div>

              {/* Contact permissions */}
              {cadet.contactNo && (
                <div className="flex items-center space-x-2 text-[11px] text-slate-400 pt-1">
                  <Phone className="w-3 h-3 text-amber-500" />
                  <span>{cadet.contactNo}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Batch Promotion Modal */}
      {showPromoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white font-serif flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-amber-500" />
              <span>Academic Cadet Promotion</span>
            </h3>
            <p className="text-xs text-slate-300">
              Promoting <strong className="text-amber-400">{selectedCadetIds.length} selected cadet(s)</strong> to the next academic level without destroying historical attendance data.
            </p>

            <div className="space-y-1.5 text-xs">
              <label className="block text-slate-300 font-semibold">Target Promotion Year Level:</label>
              <select
                value={targetPromotionYear}
                onChange={(e) => setTargetPromotionYear(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-100 text-xs"
              >
                <option value="2nd Year">2nd Year Cadets</option>
                <option value="3rd Year">3rd Year Cadets</option>
                <option value="Alumni">Graduated Alumni</option>
              </select>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowPromoteModal(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-semibold rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleExecutePromotion}
                disabled={selectedCadetIds.length === 0}
                className="px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded shadow disabled:opacity-50"
              >
                Confirm Promotion
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
