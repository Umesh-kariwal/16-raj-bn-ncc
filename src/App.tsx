import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { OfficialFooter } from './components/OfficialFooter';
import { NCCSongModal } from './components/NCCSongModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CadetsPage } from './pages/CadetsPage';
import { AttendancePage } from './pages/AttendancePage';
import { CampsPage } from './pages/CampsPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AlumniPage } from './pages/AlumniPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { AdminPage } from './pages/AdminPage';

export const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isSongModalOpen, setIsSongModalOpen] = useState<boolean>(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onNavigate={(tab) => setActiveTab(tab)} onOpenSongModal={() => setIsSongModalOpen(true)} />;
      case 'about':
        return <AboutPage onOpenSongModal={() => setIsSongModalOpen(true)} />;
      case 'cadets':
        return <CadetsPage />;
      case 'attendance':
        return <AttendancePage />;
      case 'camps':
        return <CampsPage />;
      case 'events':
        return <EventsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'alumni':
        return <AlumniPage />;
      case 'achievements':
        return <AchievementsPage />;
      case 'documents':
        return <DocumentsPage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage onNavigate={(tab) => setActiveTab(tab)} onOpenSongModal={() => setIsSongModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <div>
        <Header />
        <Navigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onOpenSongModal={() => setIsSongModalOpen(true)} 
        />
        
        <main className="max-w-7xl mx-auto px-4 pt-6">
          {renderActiveTab()}
        </main>
      </div>

      <OfficialFooter />

      {/* Global Song Player Modal */}
      <NCCSongModal 
        isOpen={isSongModalOpen} 
        onClose={() => setIsSongModalOpen(false)} 
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
};

export default App;
