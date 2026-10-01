import React from 'react';
import { Shield, Radio, Wifi, WifiOff, User, Lock, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

export const Header: React.FC = () => {
  const { currentUser, activeRole, switchRole, logout } = useAuth();
  const { unitConfig, isOnline, pendingSyncCount } = useApp();

  return (
    <header className="bg-slate-950 text-slate-100 border-b border-slate-800 sticky top-0 z-40 shadow-xl">
      {/* Top Emergency / Status Bar */}
      <div className="bg-slate-900 px-4 py-1.5 text-xs border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-3 text-slate-300">
          <span className="flex items-center space-x-1 font-semibold text-amber-400">
            <Shield className="w-3.5 h-3.5 text-amber-500" />
            <span>INSTITUTIONAL PORTAL</span>
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-400 truncate max-w-xs">{unitConfig.collegeName}</span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Network Sync Status Indicator (Requirement 30) */}
          <div className="flex items-center space-x-1.5 font-medium">
            {isOnline ? (
              <span className="inline-flex items-center text-emerald-400 text-xs">
                <Wifi className="w-3.5 h-3.5 mr-1" />
                <span>ONLINE</span>
              </span>
            ) : (
              <span className="inline-flex items-center text-amber-400 text-xs bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
                <WifiOff className="w-3.5 h-3.5 mr-1 animate-pulse" />
                <span>OFFLINE {pendingSyncCount > 0 ? `(${pendingSyncCount} Sync Pending)` : ''}</span>
              </span>
            )}
          </div>

          {/* Quick Role Switcher for Institutional Testing */}
          <div className="flex items-center space-x-1 bg-slate-800/80 p-0.5 rounded border border-slate-700">
            <span className="text-[10px] uppercase font-bold text-slate-400 px-1.5 hidden md:inline">Role:</span>
            {(['PUBLIC', 'CADET', 'INSTRUCTOR', 'ADMIN'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors ${
                  activeRole === r 
                    ? 'bg-amber-500 text-slate-950 font-bold shadow' 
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
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center space-x-3.5">
          {/* Authentic Crest Flag Placeholder */}
          <div className="w-12 h-12 md:w-14 md:h-14 rounded bg-gradient-to-br from-red-800 via-sky-600 to-navy-900 border-2 border-amber-500 flex items-center justify-center text-amber-400 font-extrabold text-xl shadow-lg flex-shrink-0">
            16R
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight font-serif text-white">
                {unitConfig.unitName}
              </h1>
              <span className="bg-red-950/80 text-red-300 border border-red-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                RAJASTHAN BATTALION
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 font-medium">
              {unitConfig.collegeName} • <span className="text-amber-400 font-serif italic">{unitConfig.motto}</span>
            </p>
          </div>
        </div>

        {/* User Account Info Pill */}
        <div className="flex items-center space-x-3 self-end md:self-auto">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-semibold text-slate-200">{currentUser.name}</div>
            <div className="text-[10px] text-amber-400 uppercase tracking-wider font-bold">
              {currentUser.role === 'INSTRUCTOR' ? 'ANO / INSTRUCTOR' : currentUser.role}
            </div>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 font-bold text-sm">
            {currentUser.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};
