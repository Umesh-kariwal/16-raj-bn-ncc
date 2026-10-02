import React from 'react';
import { Shield, Star, Award, ChevronUp, Medkit, Zap } from 'lucide-react';

interface CadetRankBadgeProps {
  rank: string;
  className?: string;
}

export const CadetRankBadge: React.FC<CadetRankBadgeProps> = ({ rank, className = '' }) => {
  const normalizedRank = rank.toUpperCase().trim();

  // SUO - Senior Under Officer (Highest Cadet Rank: 3 Gold Stars / Crown)
  if (normalizedRank === 'SUO') {
    return (
      <div 
        className={`w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B0000] to-[#0C1E36] text-[#FFD700] border-2 border-[#FFD700] flex flex-col items-center justify-center shadow-md flex-shrink-0 ${className}`}
        title="Senior Under Officer (SUO)"
      >
        <div className="flex space-x-0.5 text-[8px]">
          <Star className="w-2.5 h-2.5 fill-[#FFD700] text-[#FFD700]" />
          <Star className="w-2.5 h-2.5 fill-[#FFD700] text-[#FFD700]" />
          <Star className="w-2.5 h-2.5 fill-[#FFD700] text-[#FFD700]" />
        </div>
        <span className="font-extrabold font-serif text-[11px] tracking-tight text-[#FFD700] leading-none mt-0.5">
          SUO
        </span>
      </div>
    );
  }

  // UO / JUO - Under Officer / Junior Under Officer (2 Gold Stars)
  if (normalizedRank === 'UO' || normalizedRank === 'JUO') {
    return (
      <div 
        className={`w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B0000] to-slate-900 text-[#FFD700] border-2 border-[#B89758] flex flex-col items-center justify-center shadow-md flex-shrink-0 ${className}`}
        title="Under Officer (UO)"
      >
        <div className="flex space-x-0.5 text-[8px]">
          <Star className="w-2.5 h-2.5 fill-[#FFD700] text-[#FFD700]" />
          <Star className="w-2.5 h-2.5 fill-[#FFD700] text-[#FFD700]" />
        </div>
        <span className="font-extrabold font-serif text-[11px] tracking-tight text-[#FFD700] leading-none mt-0.5">
          {normalizedRank}
        </span>
      </div>
    );
  }

  // CQMS - Company Quarter Master Sergeant (3 Chevrons + Shield)
  if (normalizedRank === 'CQMS') {
    return (
      <div 
        className={`w-11 h-11 rounded-xl bg-[#0C1E36] text-[#FFD700] border-2 border-[#B89758] flex flex-col items-center justify-center shadow-md flex-shrink-0 ${className}`}
        title="Company Quarter Master Sergeant (CQMS)"
      >
        <Shield className="w-4 h-4 text-[#FFD700] fill-[#FFD700]/20" />
        <span className="font-extrabold font-serif text-[9px] tracking-tighter text-[#FFD700] leading-none mt-0.5">
          CQMS
        </span>
      </div>
    );
  }

  // SGT - Sergeant (3 Gold Chevrons)
  if (normalizedRank === 'SGT') {
    return (
      <div 
        className={`w-11 h-11 rounded-xl bg-[#0C1E36] text-[#FFD700] border border-[#B89758] flex flex-col items-center justify-center shadow-sm flex-shrink-0 ${className}`}
        title="Sergeant (SGT)"
      >
        <div className="flex flex-col items-center -space-y-1">
          <ChevronUp className="w-3.5 h-3.5 text-[#FFD700] stroke-[3]" />
          <ChevronUp className="w-3.5 h-3.5 text-[#FFD700] stroke-[3]" />
          <ChevronUp className="w-3.5 h-3.5 text-[#FFD700] stroke-[3]" />
        </div>
        <span className="font-bold text-[8px] tracking-tighter text-white leading-none">
          SGT
        </span>
      </div>
    );
  }

  // CPL - Corporal (2 Gold Chevrons)
  if (normalizedRank === 'CPL') {
    return (
      <div 
        className={`w-11 h-11 rounded-xl bg-[#0C1E36] text-white border border-slate-300 flex flex-col items-center justify-center shadow-sm flex-shrink-0 ${className}`}
        title="Corporal (CPL)"
      >
        <div className="flex flex-col items-center -space-y-1">
          <ChevronUp className="w-3.5 h-3.5 text-[#B89758] stroke-[3]" />
          <ChevronUp className="w-3.5 h-3.5 text-[#B89758] stroke-[3]" />
        </div>
        <span className="font-bold text-[8px] tracking-tighter text-slate-200 leading-none mt-0.5">
          CPL
        </span>
      </div>
    );
  }

  // L/CPL - Lance Corporal (1 Chevron)
  if (normalizedRank === 'L/CPL' || normalizedRank === 'LCPL') {
    return (
      <div 
        className={`w-11 h-11 rounded-xl bg-[#0C1E36] text-white border border-slate-300 flex flex-col items-center justify-center shadow-sm flex-shrink-0 ${className}`}
        title="Lance Corporal (L/CPL)"
      >
        <ChevronUp className="w-4 h-4 text-[#B89758] stroke-[3]" />
        <span className="font-bold text-[8px] tracking-tighter text-slate-200 leading-none">
          L/CPL
        </span>
      </div>
    );
  }

  // Default: Cadet (Official Beret Badge / Shield Insignia)
  return (
    <div 
      className={`w-11 h-11 rounded-xl bg-gradient-to-br from-[#0C1E36] to-slate-800 text-white border border-[#B89758]/60 flex flex-col items-center justify-center shadow-sm flex-shrink-0 relative overflow-hidden ${className}`}
      title="NCC Cadet"
    >
      {/* Tri-color tiny strip on left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 flex flex-col">
        <div className="h-1/3 bg-[#B71C1C]" />
        <div className="h-1/3 bg-[#0C1E36]" />
        <div className="h-1/3 bg-[#0288D1]" />
      </div>
      <Shield className="w-4 h-4 text-[#FFD700] fill-[#FFD700]/20" />
      <span className="font-bold text-[8px] tracking-tighter text-slate-200 leading-none mt-0.5 font-serif">
        CDT
      </span>
    </div>
  );
};
