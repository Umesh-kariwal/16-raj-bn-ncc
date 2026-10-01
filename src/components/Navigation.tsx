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
  Music 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSongModal: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab, onOpenSongModal }) => {
  const { hasPermission, activeRole } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, minRole: 'PUBLIC' as const },
    { id: 'about', label: 'About NCC', icon: Info, minRole: 'PUBLIC' as const },
    { id: 'cadets', label: 'Cadets', icon: Users, minRole: 'PUBLIC' as const },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare, minRole: 'CADET' as const, highlight: true },
    { id: 'camps', label: 'Camps', icon: Tent, minRole: 'PUBLIC' as const },
    { id: 'events', label: 'Events', icon: Calendar, minRole: 'PUBLIC' as const },
    { id: 'gallery', label: 'Gallery', icon: GalleryIcon, minRole: 'PUBLIC' as const },
    { id: 'alumni', label: 'Alumni', icon: GraduationCap, minRole: 'PUBLIC' as const },
    { id: 'achievements', label: 'Achievements', icon: Award, minRole: 'PUBLIC' as const },
    { id: 'documents', label: 'Archive', icon: FileText, minRole: 'PUBLIC' as const },
    { id: 'admin', label: 'Admin Panel', icon: Settings, minRole: 'INSTRUCTOR' as const }
  ];

  const visibleItems = navItems.filter(item => hasPermission(item.minRole));

  return (
    <>
      {/* Desktop Main Navigation Bar */}
      <nav className="bg-slate-900 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {visibleItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive 
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md' 
                      : item.highlight 
                        ? 'bg-red-950/70 text-red-300 border border-red-800 hover:bg-red-900/80' 
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Official NCC Song Button */}
          <button
            onClick={onOpenSongModal}
            className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-red-900 to-sky-900 hover:from-red-800 hover:to-sky-800 text-amber-300 border border-amber-500/50 rounded-md text-xs font-bold shadow transition-all"
          >
            <Music className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>NCC Song</span>
          </button>
        </div>
      </nav>

      {/* Mobile PWA Bottom Navigation Bar (Requirement 8 - Mobile First) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950 border-t border-slate-800 px-2 py-1 flex justify-around items-center shadow-2xl">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'home' ? 'text-amber-400 font-bold' : 'text-slate-400'}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('cadets')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'cadets' ? 'text-amber-400 font-bold' : 'text-slate-400'}`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Cadets</span>
        </button>

        {/* Primary Action Button: Attendance */}
        <button
          onClick={() => setActiveTab('attendance')}
          className={`flex flex-col items-center py-1 px-3 rounded-full border shadow-lg ${
            activeTab === 'attendance'
              ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
              : 'bg-red-900 text-red-100 border-red-700 font-semibold'
          }`}
        >
          <CheckSquare className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Attendance</span>
        </button>

        <button
          onClick={() => setActiveTab('camps')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'camps' ? 'text-amber-400 font-bold' : 'text-slate-400'}`}
        >
          <Tent className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Camps</span>
        </button>

        {hasPermission('INSTRUCTOR') ? (
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'admin' ? 'text-amber-400 font-bold' : 'text-slate-400'}`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Admin</span>
          </button>
        ) : (
          <button
            onClick={onOpenSongModal}
            className="flex flex-col items-center py-1 px-2 rounded text-amber-400"
          >
            <Music className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Song</span>
          </button>
        )}
      </div>
    </>
  );
};
