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
  const { currentUser, switchRole, logout, isAuthenticated } = useAuth();
  const { unitConfig, isOnline, pendingSyncCount } = useApp();

  return (
    <header className="bg-forest text-parchment border-b-2 border-brass/50 shadow-md sticky top-0 z-40 no-print">
      {/* Top Thin Institutional Strip */}
      <div className="bg-forest-dark px-4 md:px-8 py-1.5 text-[11px] border-b border-forest-light/60 flex justify-between items-center text-parchment/80">
        <div className="flex items-center space-x-3">
          <span className="font-semibold tracking-wider text-brass-light uppercase">
            16 RAJ BN NCC
          </span>
          <span className="text-forest-light">|</span>
          <span className="hidden sm:inline font-medium">{unitConfig.collegeName}</span>
        </div>

        <div className="flex items-center space-x-4">
          {!isOnline && (
            <span className="inline-flex items-center text-amber-200 bg-burgundy/80 px-2.5 py-0.5 rounded text-[10px] font-semibold border border-brass/30">
              <WifiOff className="w-3 h-3 mr-1 animate-pulse" />
              <span>OFFLINE {pendingSyncCount > 0 ? `(${pendingSyncCount} Syncing)` : ''}</span>
            </span>
          )}
          <span className="hidden md:inline text-parchment/60 font-serif italic text-[11px]">
            {unitConfig.motto}
          </span>
        </div>
      </div>

      {/* Main Battalion Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          {/* Unit Insignia Shield */}
          <div className="w-10 h-10 md:w-12 md:h-12 rounded bg-olive-dark border border-brass flex items-center justify-center text-parchment font-serif font-bold text-base md:text-lg shadow-sm flex-shrink-0">
            16R
          </div>
          <div className="space-y-0.5">
            <h1 className="text-lg md:text-2xl font-bold tracking-tight font-serif text-parchment">
              {unitConfig.unitName}
            </h1>
            <p className="text-xs text-parchment/70 font-medium">
              {unitConfig.collegeName} • <span className="text-brass-light font-serif italic">{unitConfig.motto}</span>
            </p>
          </div>
        </div>

        {/* User Auth Controls & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          {isAuthenticated ? (
            <div className="flex items-center space-x-3 bg-forest-light/60 border border-brass/30 px-3 py-1.5 rounded">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-parchment">{currentUser.name}</div>
                <div className="text-[10px] text-brass-light font-semibold uppercase">
                  {currentUser.role === 'INSTRUCTOR' ? 'ANO / INSTRUCTOR' : currentUser.role}
                </div>
              </div>
              <button
                onClick={logout}
                title="Logout Session"
                className="p-1.5 bg-forest-dark hover:bg-burgundy text-parchment/90 hover:text-white rounded border border-brass/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="px-3.5 py-1.5 bg-brass hover:bg-brass-dark text-forest font-semibold text-xs rounded border border-brass-light flex items-center space-x-1.5 shadow-sm transition-all min-h-[38px]"
            >
              <LogIn className="w-4 h-4" />
              <span>Cadet Portal</span>
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-parchment hover:text-white bg-forest-light/60 rounded border border-brass/30 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
