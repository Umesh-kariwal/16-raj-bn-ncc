import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { OfficialFooter } from './components/OfficialFooter';
import { LoginModal } from './components/LoginModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ArmouryPage } from './pages/ArmouryPage';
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
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onNavigate={(tab) => setActiveTab(tab)} />;
      case 'about':
        return <AboutPage />;
      case 'armoury':
        return <ArmouryPage />;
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
        return <HomePage onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between font-sans">
      <div>
        <Header 
          onOpenLoginModal={() => setIsLoginModalOpen(true)}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <Navigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        
        <main className="max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-10">
          {renderActiveTab()}
        </main>
      </div>

      <OfficialFooter />

      {/* Institutional Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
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
