import React from 'react';
import { 
  Home, 
  Info, 
  Shield,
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
    { id: 'armoury', label: 'Armoury & Kit', icon: Shield, minRole: 'PUBLIC' as const },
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
      <nav className="bg-surface border-b border-ncc-border hidden md:block no-print">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex space-x-1 overflow-x-auto py-1.5">
            {visibleItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded text-xs font-semibold transition-all whitespace-nowrap min-h-[38px] ${
                    isActive 
                      ? 'bg-ncc-navy text-surface font-bold shadow-xs' 
                      : item.highlight 
                        ? 'bg-canvas text-ncc-navy border border-ncc-brass/50 hover:bg-ncc-brass/10 font-bold' 
                        : 'text-ncc-navy/80 hover:bg-canvas hover:text-ncc-navy'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-ncc-navy/70 backdrop-blur-xs flex justify-end animate-fade-in no-print">
          <div className="w-4/5 max-w-xs bg-canvas text-ncc-navy h-full shadow-2xl flex flex-col justify-between border-l border-ncc-border">
            <div>
              {/* Drawer Header */}
              <div className="bg-ncc-navy text-surface p-4 border-b border-ncc-brass/40 flex justify-between items-center">
                <div>
                  <div className="font-bold font-serif text-sm">16 Raj BN NCC</div>
                  <div className="text-[10px] text-ncc-brassLight font-serif">College Unit Navigation</div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-surface/80 hover:text-white rounded hover:bg-ncc-navyDark min-h-[44px] min-w-[44px] flex items-center justify-center"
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
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded text-xs font-semibold transition-all min-h-[44px] ${
                        isActive 
                          ? 'bg-ncc-navy text-surface shadow font-bold' 
                          : item.highlight
                            ? 'bg-ncc-brass/20 text-ncc-navy font-bold border border-ncc-brass/40'
                            : 'text-ncc-navy/80 hover:bg-surface'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-ncc-brassLight' : 'text-ncc-navy/60'}`} />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-ncc-navy/40" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 bg-surface border-t border-ncc-border text-center text-[11px] text-ncc-navy/70 font-serif">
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
            activeTab === 'home' ? 'text-[#0C1E36] font-bold' : 'text-slate-600'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => handleSelectTab('cadets')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center ${
            activeTab === 'cadets' ? 'text-[#0C1E36] font-bold' : 'text-slate-600'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Cadets</span>
        </button>

        {/* Highlighted Attendance Button */}
        <button
          onClick={() => handleSelectTab('attendance')}
          className={`flex flex-col items-center py-1 px-3 rounded-full border shadow min-h-[44px] justify-center transition-all ${
            activeTab === 'attendance'
              ? 'bg-[#8B0000] text-white border-[#FFD700] font-bold shadow-md'
              : 'bg-[#0C1E36] text-[#FFD700] border-[#B89758]/60 font-bold shadow-xs'
          }`}
        >
          <CheckSquare className="w-5 h-5 text-[#FFD700]" />
          <span className="text-[10px] mt-0.5">Attendance</span>
        </button>

        <button
          onClick={() => handleSelectTab('camps')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center ${
            activeTab === 'camps' ? 'text-[#0C1E36] font-bold' : 'text-slate-600'
          }`}
        >
          <Tent className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Camps</span>
        </button>

        <button
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center py-1 px-3 rounded-lg min-h-[44px] justify-center text-slate-600 hover:text-[#0C1E36]"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">More</span>
        </button>
      </div>
    </>
  );
};
