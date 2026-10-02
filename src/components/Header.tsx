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
    <header className="bg-[#0a192f] text-white border-t-4 border-[#FF9933] shadow-md sticky top-0 z-40 no-print">
      {/* Top Bar — Institutional Identity & Status */}
      <div className="bg-[#061122] px-4 py-1.5 text-xs border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-slate-300">
          <span className="flex items-center space-x-1 font-bold text-amber-400">
            <Shield className="w-3.5 h-3.5 text-amber-500" />
            <span>OFFICIAL NCC UNIT PORTAL</span>
          </span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-300 font-medium">{unitConfig.collegeName}</span>
        </div>

        <div className="flex items-center space-x-3">
          {/* Online/Offline PWA Indicator */}
          <div className="flex items-center space-x-1 text-[11px] font-medium">
            {isOnline ? (
              <span className="inline-flex items-center text-emerald-400">
                <Wifi className="w-3 h-3 mr-1" />
                <span>ONLINE</span>
              </span>
            ) : (
              <span className="inline-flex items-center text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700">
                <WifiOff className="w-3 h-3 mr-1 animate-pulse" />
                <span>OFFLINE {pendingSyncCount > 0 ? `(${pendingSyncCount} Syncing)` : ''}</span>
              </span>
            )}
          </div>

          {/* Quick Role Switcher for Testing/Role Navigation */}
          <div className="hidden sm:flex items-center space-x-1 bg-slate-800/80 p-0.5 rounded border border-slate-700">
            <span className="text-[10px] uppercase font-bold text-slate-400 px-1">Role:</span>
            {(['PUBLIC', 'CADET', 'INSTRUCTOR', 'ADMIN'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={`px-2 py-0.5 text-[10px] font-bold rounded transition-colors ${
                  activeRole === r 
                    ? 'bg-amber-500 text-slate-950 shadow' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {r === 'INSTRUCTOR' ? 'ANO' : r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Battalion Banner */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Authentic Crest Flag Placeholder */}
          <div className="w-11 h-11 md:w-13 md:h-13 rounded bg-[#556b2f] border-2 border-amber-500 flex items-center justify-center text-white font-extrabold text-lg shadow flex-shrink-0">
            16R
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg md:text-2xl font-bold tracking-tight font-serif text-white">
                {unitConfig.unitName}
              </h1>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase hidden sm:inline-block">
                RAJASTHAN BATTALION
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">
              {unitConfig.collegeName} • <span className="text-amber-400 italic">{unitConfig.motto}</span>
            </p>
          </div>
        </div>

        {/* User Authentication Entry & Mobile Menu Hamburger */}
        <div className="flex items-center space-x-2">
          {isAuthenticated ? (
            <div className="flex items-center space-x-2">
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
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow transition-colors min-h-[38px]"
            >
              <LogIn className="w-4 h-4" />
              <span>Portal Login</span>
            </button>
          )}

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-200 hover:text-white bg-slate-800 rounded-lg border border-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};
