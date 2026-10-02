import React from 'react';

interface NCCLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const NCCLogo: React.FC<NCCLogoProps> = ({ 
  className = '', 
  size = 'md',
  showText = false 
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`inline-flex items-center space-x-3 ${className}`}>
      {/* Official NCC Tri-Color Flag Insignia Badge */}
      <div className={`relative ${sizeMap[size]} rounded-md overflow-hidden shadow-md border-2 border-[#B89758] flex-shrink-0 bg-[#0C1E36]`}>
        {/* 3 Vertical Stripes: Red (Army), Navy (Navy), Light Blue (Air Force) */}
        <div className="absolute inset-0 flex">
          <div className="w-1/3 h-full bg-[#B71C1C]" title="Army (Red)" />
          <div className="w-1/3 h-full bg-[#0C1E36]" title="Navy (Dark Blue)" />
          <div className="w-1/3 h-full bg-[#0288D1]" title="Air Force (Light Blue)" />
        </div>

        {/* Central Gold NCC Emblem / Crest */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-4/5 h-4/5 drop-shadow-md">
            {/* Outer Laurel / Lotus Ring (Gold) */}
            <circle cx="50" cy="50" r="42" fill="none" stroke="#D4AF37" strokeWidth="3" strokeDasharray="6 3" />
            <circle cx="50" cy="50" r="36" fill="#0C1E36" stroke="#B89758" strokeWidth="2" />
            
            {/* Golden Star / Emblem */}
            <path d="M50 16 L55 35 L74 35 L59 46 L65 65 L50 53 L35 65 L41 46 L26 35 L45 35 Z" fill="#FFD700" opacity="0.25" />

            {/* Central NCC Crest Shield */}
            <path d="M50 20 L68 28 V50 C68 64 50 74 50 74 C50 74 32 64 32 50 V28 Z" fill="#8B0000" stroke="#FFD700" strokeWidth="2" />
            
            {/* Bold NCC Text */}
            <text x="50" y="48" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="18" fontFamily="serif" letterSpacing="1">
              NCC
            </text>
            <text x="50" y="60" textAnchor="middle" fill="#FFD700" fontWeight="bold" fontSize="7" fontFamily="sans-serif">
              16 RAJ
            </text>

            {/* Bottom Ribbon / Scroll with Motto */}
            <path d="M22 76 Q50 86 78 76 L74 82 Q50 90 26 82 Z" fill="#B89758" stroke="#0C1E36" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {showText && (
        <div className="space-y-0.5">
          <div className="text-sm font-bold font-serif text-[#0C1E36] leading-tight">
            16 RAJASTHAN BATTALION NCC
          </div>
          <div className="text-[11px] font-serif italic text-[#8B0000] font-semibold">
            Unity and Discipline • एकता और अनुशासन
          </div>
        </div>
      )}
    </div>
  );
};
