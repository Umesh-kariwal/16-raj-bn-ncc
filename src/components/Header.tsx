import React from 'react';
import { WifiOff, LogIn, LogOut, Menu, X, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { NCCLogo } from './NCCLogo';

interface HeaderProps {
  onOpenLoginModal: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenLoginModal, 
  mobileMenuOpen, 
  setMobileMenuOpen 
}) => {
  const { currentUser, logout, isAuthenticated } = useAuth();
  const { unitConfig, isOnline, pendingSyncCount } = useApp();

  return (
    <header className="bg-white text-ncc-navy border-b border-slate-200 shadow-sm sticky top-0 z-40 no-print">
      
      {/* Top Institutional Micro Bar with NCC Tri-Color Strip */}
      <div className="relative bg-[#0C1E36] text-white px-3 sm:px-6 md:px-8 py-1.5 text-[10px] sm:text-[11px] font-sans flex justify-between items-center">
        {/* NCC Tri-Color Accent Line at Very Top */}
        <div className="absolute top-0 left-0 right-0 h-1 flex">
          <div className="w-1/3 h-full bg-[#B71C1C]" />
          <div className="w-1/3 h-full bg-[#0C1E36]" />
          <div className="w-1/3 h-full bg-[#0288D1]" />
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3 pt-0.5 min-w-0">
          <span className="font-bold tracking-wider sm:tracking-widest text-[#B89758] uppercase font-serif truncate">
            16 RAJ BN NCC • OFFICIAL PORTAL
          </span>
          <span className="text-slate-500 hidden md:inline">|</span>
          <span className="hidden md:inline text-slate-200 font-medium truncate">{unitConfig.collegeName}</span>
        </div>

        <div className="flex items-center space-x-3 pt-0.5 flex-shrink-0">
          {!isOnline && (
            <span className="inline-flex items-center text-amber-200 bg-[#8B0000] px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold border border-[#B89758]/40">
              <WifiOff className="w-3 h-3 mr-1 animate-pulse" />
              <span>OFFLINE {pendingSyncCount > 0 ? `(${pendingSyncCount})` : ''}</span>
            </span>
          )}
          <span className="hidden lg:inline font-serif italic text-[#B89758] text-[11px] font-bold">
            "{unitConfig.motto}"
          </span>
        </div>
      </div>

      {/* Main Battalion Banner */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Official Insignia & Title */}
        <div className="flex items-center space-x-2.5 sm:space-x-4 min-w-0 flex-1">
          <div className="hidden sm:block flex-shrink-0">
            <NCCLogo size="md" />
          </div>
          <div className="sm:hidden flex-shrink-0">
            <NCCLogo size="sm" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-xl md:text-2xl font-bold tracking-tight font-serif text-[#0C1E36] leading-snug truncate">
              {unitConfig.unitName}
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-600 font-medium truncate leading-tight">
              <span>{unitConfig.collegeName}</span>
              <span className="hidden sm:inline-block text-slate-400 mx-1.5">•</span>
              <span className="hidden sm:inline-block text-[#8B0000] font-serif font-bold italic">{unitConfig.motto}</span>
            </p>
          </div>
        </div>

        {/* Right: Auth Action & Navigation Drawer */}
        <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
          {isAuthenticated ? (
            <div className="flex items-center space-x-2 sm:space-x-3 bg-slate-50 border border-slate-200 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg shadow-xs">
              <div className="text-right hidden md:block">
                <div className="text-xs font-bold text-[#0C1E36]">{currentUser.name}</div>
                <div className="text-[10px] text-[#8B0000] font-bold uppercase">
                  {currentUser.role === 'INSTRUCTOR' ? 'ANO / INSTRUCTOR' : currentUser.role}
                </div>
              </div>
              <button
                onClick={logout}
                title="Logout Session"
                className="p-1.5 bg-white hover:bg-[#8B0000] hover:text-white text-[#0C1E36] rounded-md border border-slate-300 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-lg border border-[#B89758] flex items-center space-x-1.5 shadow-sm transition-all min-h-[36px] sm:min-h-[40px] flex-shrink-0"
            >
              <LogIn className="w-3.5 h-3.5 text-[#B89758]" />
              <span className="hidden sm:inline">Cadet Portal Login</span>
              <span className="sm:hidden text-[11px] text-[#FFD700]">Login</span>
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 sm:p-2 text-[#0C1E36] hover:bg-slate-100 rounded-lg border border-slate-200 min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[40px] flex items-center justify-center flex-shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#8B0000]" /> : <Menu className="w-5 h-5 text-[#0C1E36]" />}
          </button>
        </div>
      </div>
    </header>
  );
};
