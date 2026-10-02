import React from 'react';
import { Shield, Wifi, WifiOff, User, LogIn, LogOut, Menu, X, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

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
    <header className="bg-surface text-ncc-navy border-b border-ncc-border shadow-xs sticky top-0 z-40 no-print">
      {/* Top Micro Strip */}
      <div className="bg-ncc-navy text-surface px-4 md:px-8 py-1.5 text-[11px] font-sans flex justify-between items-center border-b border-ncc-brass/30">
        <div className="flex items-center space-x-3">
          <span className="font-semibold tracking-wider text-ncc-brassLight uppercase">
            16 RAJ BN NCC
          </span>
          <span className="text-ncc-navy/40">|</span>
          <span className="hidden sm:inline font-medium text-surface/90">{unitConfig.collegeName}</span>
        </div>

        <div className="flex items-center space-x-4">
          {!isOnline && (
            <span className="inline-flex items-center text-amber-200 bg-ncc-red/80 px-2.5 py-0.5 rounded text-[10px] font-semibold border border-ncc-brass/30">
              <WifiOff className="w-3 h-3 mr-1 animate-pulse" />
              <span>OFFLINE {pendingSyncCount > 0 ? `(${pendingSyncCount} Syncing)` : ''}</span>
            </span>
          )}
          <span className="hidden md:inline font-serif italic text-ncc-brassLight text-[11px]">
            {unitConfig.motto}
          </span>
        </div>
      </div>

      {/* Main Battalion Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          {/* Official Crest Badge */}
          <div className="w-11 h-11 md:w-13 md:h-13 rounded bg-ncc-navy border border-ncc-brass flex items-center justify-center text-ncc-brassLight font-serif font-bold text-lg md:text-xl shadow-xs flex-shrink-0">
            16R
          </div>
          <div className="space-y-0.5">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight font-serif text-ncc-navy">
              {unitConfig.unitName}
            </h1>
            <p className="text-xs text-ncc-navy/70 font-medium">
              {unitConfig.collegeName} • <span className="text-ncc-brassDark font-serif italic">{unitConfig.motto}</span>
            </p>
          </div>
        </div>

        {/* User Auth Controls & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          {isAuthenticated ? (
            <div className="flex items-center space-x-3 bg-canvas border border-ncc-border px-3 py-1.5 rounded">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-ncc-navy">{currentUser.name}</div>
                <div className="text-[10px] text-ncc-brassDark font-semibold uppercase">
                  {currentUser.role === 'INSTRUCTOR' ? 'ANO / INSTRUCTOR' : currentUser.role}
                </div>
              </div>
              <button
                onClick={logout}
                title="Logout Session"
                className="p-1.5 bg-surface hover:bg-ncc-red hover:text-white text-ncc-navy rounded border border-ncc-border transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="px-4 py-2 bg-ncc-navy hover:bg-ncc-navyDark text-surface font-serif font-semibold text-xs rounded border border-ncc-brass flex items-center space-x-2 shadow-xs transition-all min-h-[38px]"
            >
              <LogIn className="w-3.5 h-3.5 text-ncc-brassLight" />
              <span>Cadet Portal</span>
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ncc-navy hover:text-black bg-canvas rounded border border-ncc-border min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
