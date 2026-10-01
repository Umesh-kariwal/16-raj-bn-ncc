import React, { createContext, useContext, useState, useEffect } from 'react';
import { SchoolUnitConfig, AcademicSession } from '../types';
import { storageAdapter } from '../services/storageAdapter';

interface AppContextType {
  unitConfig: SchoolUnitConfig;
  updateUnitConfig: (config: SchoolUnitConfig) => void;
  academicSessions: AcademicSession[];
  activeSession: AcademicSession | null;
  setActiveSessionId: (sessionId: string) => void;
  isOnline: boolean;
  pendingSyncCount: number;
  refreshDataSignal: number;
  triggerRefresh: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [unitConfig, setUnitConfig] = useState<SchoolUnitConfig>(() => storageAdapter.getUnitConfig());
  const [academicSessions, setAcademicSessions] = useState<AcademicSession[]>(() => storageAdapter.getAcademicSessions());
  const [activeSessionId, setActiveSessionIdState] = useState<string>('session-2026-27');
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(0);
  const [refreshDataSignal, setRefreshDataSignal] = useState<number>(0);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    // Check pending sync records count
    const records = storageAdapter.getAttendanceRecords();
    const pending = records.filter(r => r.syncStatus === 'PENDING').length;
    setPendingSyncCount(pending);
  }, [refreshDataSignal]);

  const activeSession = academicSessions.find(s => s.id === activeSessionId) || academicSessions[0] || null;

  const updateUnitConfig = (config: SchoolUnitConfig) => {
    storageAdapter.saveUnitConfig(config);
    setUnitConfig(config);
    triggerRefresh();
  };

  const setActiveSessionId = (sessionId: string) => {
    setActiveSessionIdState(sessionId);
  };

  const triggerRefresh = () => {
    setRefreshDataSignal(prev => prev + 1);
  };

  return (
    <AppContext.Provider value={{
      unitConfig,
      updateUnitConfig,
      academicSessions,
      activeSession,
      setActiveSessionId,
      isOnline,
      pendingSyncCount,
      refreshDataSignal,
      triggerRefresh
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
