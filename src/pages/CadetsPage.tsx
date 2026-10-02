import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  UserPlus, 
  GraduationCap, 
  Phone, 
  Droplet,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Cadet } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';
import { CadetRankBadge } from '../components/CadetRankBadge';

export const CadetsPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [cadets, setCadets] = useState<Cadet[]>(() => storageAdapter.getCadets());
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showPromoteModal, setShowPromoteModal] = useState<boolean>(false);
  const [selectedCadetIds, setSelectedCadetIds] = useState<string[]>([]);
  const [targetPromotionYear, setTargetPromotionYear] = useState<'2nd Year' | '3rd Year' | 'Alumni'>('2nd Year');

  const isInstructorOrAdmin = hasPermission('INSTRUCTOR');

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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>CADET ROSTER DIRECTORY</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-serif">Cadet Master Directory</h1>
          <p className="text-xs text-slate-500">Official cadet directory listing by year level, ranks, and companies.</p>
        </div>

        {hasPermission('ADMIN') && (
          <div className="flex space-x-2">
            <button
              onClick={() => setShowPromoteModal(true)}
              className="px-4 py-2.5 bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow transition-colors min-h-[44px]"
            >
              <GraduationCap className="w-4 h-4 text-amber-400" />
              <span>Promote Selected Cadets</span>
            </button>
          </div>
        )}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        
        {/* Search input */}
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Search by Cadet Name, Regimental No (e.g. RJ/26/SD/A...), Rank..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-600 min-h-[44px]"
          />
        </div>

        {/* Year Filter Tabs */}
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-semibold min-h-[44px]"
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
        {filteredCadets.length > 0 ? (
          filteredCadets.map(cadet => {
            const isSelected = selectedCadetIds.includes(cadet.id);
            return (
              <div 
                key={cadet.id}
                className={`bg-white border rounded-xl p-5 space-y-3 transition-all relative shadow-sm ${
                  isSelected ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Promotion Checkbox for Admins */}
                {hasPermission('ADMIN') && (
                  <div className="absolute top-4 right-4">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleToggleSelectCadet(cadet.id)}
                      className="w-4 h-4 accent-amber-600 rounded cursor-pointer"
                    />
                  </div>
                )}

                {/* Cadet Header with Rank Badge */}
                <div className="flex items-start space-x-3">
                  <CadetRankBadge rank={cadet.rank} />
                  <div className="space-y-0.5 pr-6">
                    <div className="flex items-center space-x-1.5">
                      <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                        {cadet.rank}
                      </span>
                      <span className="text-slate-500 text-[11px] font-semibold">{cadet.currentYearLevel}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{cadet.fullName}</h3>
                    <div className="text-amber-800 font-mono text-xs font-bold flex items-center space-x-1.5 flex-wrap">
                      <span>{cadet.regimentalNo}</span>
                      {(cadet.isTemporaryRegimentNumber || cadet.regimentalNo.toUpperCase().startsWith('TEMP-NCC')) && (
                        <span className="bg-amber-600 text-white text-[9px] font-sans font-extrabold px-1.5 py-0.2 rounded uppercase">
                          TEMPORARY
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Cadet Attributes Grid */}
                <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <div>
                    <span className="text-slate-500 block">Company / Coy:</span>
                    <span className="text-slate-900 font-semibold">{cadet.company}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Joining Session:</span>
                    <span className="text-slate-900 font-semibold">{cadet.joiningYear}</span>
                  </div>
                  
                  {/* Privileged Contact Attributes (Redacted for Public) */}
                  {isInstructorOrAdmin ? (
                    <>
                      <div>
                        <span className="text-slate-500 block">Blood Group:</span>
                        <span className="text-rose-700 font-bold flex items-center">
                          <Droplet className="w-3 h-3 mr-0.5 fill-rose-600" />
                          {cadet.bloodGroup}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Attendance:</span>
                        <span className="text-emerald-700 font-bold">{cadet.overallAttendancePercentage ?? 90}%</span>
                      </div>
                    </>
                  ) : (
                    <div className="col-span-2 text-[10px] text-amber-800 bg-amber-50 border border-amber-200 p-1.5 rounded flex items-center space-x-1 font-semibold">
                      <ShieldCheck className="w-3 h-3 text-amber-700 flex-shrink-0" />
                      <span>Contact Info Redacted for Public Privacy</span>
                    </div>
                  )}
                </div>

                {/* Privileged Phone Number (Redacted for Public) */}
                {isInstructorOrAdmin && cadet.contactNo && (
                  <div className="flex items-center space-x-2 text-[11px] text-slate-600 pt-1 border-t border-slate-100">
                    <Phone className="w-3 h-3 text-amber-700" />
                    <span className="font-mono">{cadet.contactNo}</span>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-xl border border-dashed border-slate-300">
            No cadets found matching search criteria.
          </div>
        )}
      </div>

      {/* Batch Promotion Modal */}
      {showPromoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 font-serif flex items-center space-x-2 border-b border-slate-200 pb-3">
              <GraduationCap className="w-5 h-5 text-amber-600" />
              <span>Academic Cadet Promotion</span>
            </h3>
            <p className="text-xs text-slate-700">
              Promoting <strong className="text-slate-900">{selectedCadetIds.length} selected cadet(s)</strong> to the next academic level without destroying historical attendance data.
            </p>

            <div className="space-y-1.5 text-xs">
              <label className="block text-slate-700 font-semibold">Target Promotion Year Level:</label>
              <select
                value={targetPromotionYear}
                onChange={(e) => setTargetPromotionYear(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 text-xs font-semibold min-h-[44px]"
              >
                <option value="2nd Year">2nd Year Cadets</option>
                <option value="3rd Year">3rd Year Cadets</option>
                <option value="Alumni">Graduated Alumni</option>
              </select>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowPromoteModal(false)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 min-h-[44px]"
              >
                Cancel
              </button>
              <button
                onClick={handleExecutePromotion}
                disabled={selectedCadetIds.length === 0}
                className="px-4 py-2.5 bg-[#0a192f] text-white text-xs font-bold rounded-lg shadow disabled:opacity-50 min-h-[44px]"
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
