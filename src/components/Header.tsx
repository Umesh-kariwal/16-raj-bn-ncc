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
  const { currentUser, activeRole, switchRole, logout, isAuthenticated } = useAuth();
  const { unitConfig, isOnline, pendingSyncCount } = useApp();

  return (
    <header className="bg-[#0a192f] text-white border-t-4 border-[#FF9933] shadow-lg sticky top-0 z-40 no-print">
      {/* Top Utility & Identity Bar */}
      <div className="bg-[#061122] px-4 md:px-8 py-2 text-xs border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-3 text-slate-300">
          <span className="inline-flex items-center space-x-1.5 font-bold text-amber-400 bg-amber-950/40 border border-amber-800/60 px-2.5 py-0.5 rounded-full text-[11px] tracking-wide">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>OFFICIAL NCC UNIT PORTAL</span>
          </span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-300 font-medium">{unitConfig.collegeName}</span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Online/Offline PWA Status */}
          <div className="flex items-center space-x-1.5 text-xs font-medium">
            {isOnline ? (
              <span className="inline-flex items-center text-emerald-400 font-semibold bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/60 text-[11px]">
                <Wifi className="w-3 h-3 mr-1 text-emerald-400" />
                <span>ONLINE</span>
              </span>
            ) : (
              <span className="inline-flex items-center text-amber-300 bg-amber-950/90 px-2.5 py-0.5 rounded-full border border-amber-700 text-[11px]">
                <WifiOff className="w-3 h-3 mr-1 animate-pulse" />
                <span>OFFLINE {pendingSyncCount > 0 ? `(${pendingSyncCount} Syncing)` : ''}</span>
              </span>
            )}
          </div>

          {/* Role Switcher Pill Bar */}
          <div className="hidden lg:flex items-center space-x-1 bg-slate-950/80 p-1 rounded-lg border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 px-2">Portal Access:</span>
            {(['PUBLIC', 'CADET', 'INSTRUCTOR', 'ADMIN'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${
                  activeRole === r 
                    ? 'bg-amber-500 text-slate-950 shadow font-bold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {r === 'INSTRUCTOR' ? 'ANO' : r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Battalion Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          {/* Authentic Unit Emblem Crest Badge */}
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-[#556b2f] to-[#3f4e24] border-2 border-amber-400 flex items-center justify-center text-white font-extrabold text-xl shadow-md flex-shrink-0">
            16R
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center space-x-2.5">
              <h1 className="text-xl md:text-3xl font-extrabold tracking-tight font-serif text-white">
                {unitConfig.unitName}
              </h1>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                RAJASTHAN BATTALION
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 font-medium">
              {unitConfig.collegeName} • <span className="text-amber-400 italic font-serif font-semibold">{unitConfig.motto}</span>
            </p>
          </div>
        </div>

        {/* User Auth Controls & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          {isAuthenticated ? (
            <div className="flex items-center space-x-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-white">{currentUser.name}</div>
                <div className="text-[10px] text-amber-400 font-semibold uppercase">
                  {currentUser.role === 'INSTRUCTOR' ? 'ANO / INSTRUCTOR' : currentUser.role}
                </div>
              </div>
              <button
                onClick={logout}
                title="Logout Session"
                className="p-2 bg-slate-800 hover:bg-red-900/60 text-slate-200 hover:text-white rounded-lg border border-slate-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl flex items-center space-x-2 shadow-md transition-all min-h-[42px]"
            >
              <LogIn className="w-4 h-4" />
              <span>Portal Login</span>
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-slate-200 hover:text-white bg-slate-800 rounded-xl border border-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};
