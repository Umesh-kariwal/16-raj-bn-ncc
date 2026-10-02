import React from 'react';
import { 
  Home, 
  Info, 
  Users, 
  CheckSquare, 
  Tent, 
  Calendar, 
  Image as GalleryIcon, 
  GraduationCap, 
  Award, 
  FileText, 
  Settings, 
  X,
  Menu,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  activeTab, 
  setActiveTab, 
  mobileMenuOpen,
  setMobileMenuOpen 
}) => {
  const { hasPermission, activeRole } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, minRole: 'PUBLIC' as const },
    { id: 'about', label: 'About NCC', icon: Info, minRole: 'PUBLIC' as const },
    { id: 'cadets', label: 'Cadets', icon: Users, minRole: 'PUBLIC' as const },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare, minRole: 'CADET' as const, highlight: true },
    { id: 'camps', label: 'Camps', icon: Tent, minRole: 'PUBLIC' as const },
    { id: 'events', label: 'Events', icon: Calendar, minRole: 'PUBLIC' as const },
    { id: 'gallery', label: 'Gallery', icon: GalleryIcon, minRole: 'PUBLIC' as const },
    { id: 'achievements', label: 'Achievements', icon: Award, minRole: 'PUBLIC' as const },
    { id: 'alumni', label: 'Alumni', icon: GraduationCap, minRole: 'PUBLIC' as const },
    { id: 'documents', label: 'Archive', icon: FileText, minRole: 'PUBLIC' as const },
    { id: 'admin', label: 'Admin Panel', icon: Settings, minRole: 'INSTRUCTOR' as const }
  ];

  const visibleItems = navItems.filter(item => hasPermission(item.minRole));

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Main Institutional Navigation Bar */}
      <nav className="bg-slate-900 border-b border-slate-800 hidden md:block no-print">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex space-x-1.5 overflow-x-auto py-2">
            {visibleItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap min-h-[40px] ${
                    isActive 
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md' 
                      : item.highlight 
                        ? 'bg-stone-800 text-amber-300 border border-stone-700 hover:bg-stone-700' 
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu (One-Handed Mobile Use - Requirement 5 & 16) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end animate-fade-in no-print">
          <div className="w-4/5 max-w-xs bg-white text-slate-900 h-full shadow-2xl flex flex-col justify-between border-l border-slate-200">
            <div>
              {/* Drawer Header */}
              <div className="bg-[#0a192f] text-white p-4 border-t-4 border-[#FF9933] flex justify-between items-center">
                <div>
                  <div className="font-bold font-serif text-sm">16 Raj BN NCC</div>
                  <div className="text-[10px] text-amber-400">Navigation Menu</div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Menu Items */}
              <div className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
                {visibleItems.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTab(item.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all min-h-[44px] ${
                        isActive 
                          ? 'bg-[#0a192f] text-white shadow font-bold' 
                          : item.highlight
                            ? 'bg-amber-50 text-amber-900 font-bold border border-amber-200'
                            : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
              Government Engineering College, Barmer
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Quick Action Bar (Bottom Bar for Mobile One-Handed Access) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-2 py-1.5 flex justify-around items-center shadow-lg no-print">
        <button
          onClick={() => handleSelectTab('home')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center ${
            activeTab === 'home' ? 'text-[#0a192f] font-bold' : 'text-slate-600'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => handleSelectTab('cadets')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center ${
            activeTab === 'cadets' ? 'text-[#0a192f] font-bold' : 'text-slate-600'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Cadets</span>
        </button>

        {/* Highlighted Attendance Button */}
        <button
          onClick={() => handleSelectTab('attendance')}
          className={`flex flex-col items-center py-1 px-3 rounded-full border shadow min-h-[44px] justify-center ${
            activeTab === 'attendance'
              ? 'bg-[#0a192f] text-white border-[#0a192f] font-bold'
              : 'bg-amber-500 text-slate-950 border-amber-600 font-bold'
          }`}
        >
          <CheckSquare className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Attendance</span>
        </button>

        <button
          onClick={() => handleSelectTab('camps')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center ${
            activeTab === 'camps' ? 'text-[#0a192f] font-bold' : 'text-slate-600'
          }`}
        >
          <Tent className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Camps</span>
        </button>

        <button
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center text-slate-600"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">More</span>
        </button>
      </div>
    </>
  );
};
