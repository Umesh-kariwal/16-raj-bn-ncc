import React from 'react';
import { 
  Shield, 
  Award, 
  Users, 
  Tent, 
  Target, 
  Compass, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  BookOpen, 
  Bell,
  FileText,
  Image as GalleryIcon,
  GraduationCap,
  Sparkles,
  Flame,
  ChevronRight,
  Camera,
  MapPin,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { storageAdapter } from '../services/storageAdapter';
import { NCCLogo } from '../components/NCCLogo';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { unitConfig } = useApp();
  const { hasPermission } = useAuth();

  const cadets = storageAdapter.getCadets();
  const announcements = storageAdapter.getAnnouncements().filter(a => a.isActive);
  const camps = storageAdapter.getCamps();
  const mediaItems = storageAdapter.getMedia();

  const year1Count = cadets.filter(c => c.currentYearLevel === '1st Year').length;
  const year2Count = cadets.filter(c => c.currentYearLevel === '2nd Year').length;
  const year3Count = cadets.filter(c => c.currentYearLevel === '3rd Year').length;
  const totalActive = year1Count + year2Count + year3Count;

  return (
    <div className="space-y-16 md:space-y-24 animate-fade-in pb-20">
      
      {/* 1. GRAND CINEMATIC HERO SECTION WITH HIGH-IMPACT GRADIENT & OVERLAY */}
      <section className="relative min-h-[520px] md:min-h-[620px] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#B89758]/60 flex items-end">
        {/* Background Tricolor & Military Pride Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        
        {/* Multi-Layer Deep Gradient Overlay ensuring 100% Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1E36] via-[#0C1E36]/85 to-[#0C1E36]/40" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0C1E36]/30 to-[#0C1E36]/90" />

        {/* Hero Content Box */}
        <div className="relative z-10 p-6 md:p-14 max-w-4xl space-y-6 text-white">
          
          {/* Top Unit Insignia & Motto Strip */}
          <div className="flex flex-wrap items-center gap-3">
            <NCCLogo size="md" />
            <div className="h-6 w-px bg-[#B89758]/60 hidden sm:block" />
            <span className="text-xs md:text-sm font-serif font-bold text-[#FFD700] tracking-widest uppercase bg-[#8B0000]/90 px-3.5 py-1 rounded-md border border-[#B89758]/40 shadow-sm">
              16 RAJASTHAN BATTALION NCC
            </span>
          </div>

          {/* Main Title Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight text-white leading-tight drop-shadow-md">
              16 Raj BN NCC Portal
            </h1>
            <p className="text-lg md:text-2xl text-[#FFD700] font-serif font-bold tracking-wide">
              Government Engineering College, Barmer
            </p>
          </div>

          {/* Official Motto Banner */}
          <div className="bg-[#0C1E36]/95 border-l-4 border-[#B89758] p-4 rounded-r-xl max-w-2xl backdrop-blur-xs space-y-1.5 border-y border-r border-[#B89758]/30 shadow-md">
            <p className="text-xs md:text-sm text-white font-serif italic font-bold">
              "Unity and Discipline • एकता और अनुशासन"
            </p>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Fostering patriotism, military leadership, physical endurance, and selfless devotion in college youth across Rajasthan.
            </p>
          </div>

          {/* Action Callouts */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('cadets')}
              className="px-6 py-3.5 bg-[#B89758] hover:bg-[#a38449] text-[#0C1E36] font-serif font-bold text-xs uppercase tracking-wider rounded-xl border border-[#FFD700] shadow-lg flex items-center space-x-2 transition-all hover:scale-105 min-h-[44px]"
            >
              <Shield className="w-4 h-4 text-[#0C1E36]" />
              <span>Explore Cadet Roster</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('about')}
              className="px-6 py-3.5 bg-[#8B0000] hover:bg-[#700000] text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl border border-[#B89758]/60 shadow-lg flex items-center space-x-2 transition-all hover:scale-105 min-h-[44px]"
            >
              <Award className="w-4 h-4 text-[#FFD700]" />
              <span>Unit Heritage & History</span>
            </button>

            {hasPermission('CADET') && (
              <button
                onClick={() => onNavigate('attendance')}
                className="px-4 py-3.5 text-xs font-serif font-bold text-slate-200 hover:text-white underline underline-offset-4 flex items-center space-x-1"
              >
                <span>Cadet Portal →</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL PHOTO & MEDIA SHOWCASE CAROUSEL */}
      <section className="space-y-4">
        <div className="flex justify-between items-end border-b border-slate-200 pb-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Camera className="w-4 h-4 text-[#B89758]" />
              <span>VISUAL CHRONICLE & PHOTO GALLERY</span>
            </div>
            <h2 className="text-xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              Life in 16 Raj BN NCC
            </h2>
          </div>
          <button 
            onClick={() => onNavigate('gallery')}
            className="text-xs font-bold font-serif text-[#8B0000] hover:text-[#0C1E36] flex items-center space-x-1"
          >
            <span>View All Gallery ({mediaItems.length}) →</span>
          </button>
        </div>

        {/* Horizontal Scroll Gallery Container */}
        <div className="flex space-x-4 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin scrollbar-thumb-[#B89758]">
          {mediaItems.map(item => (
            <div 
              key={item.id} 
              className="snap-start flex-shrink-0 w-72 md:w-80 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm group space-y-3"
            >
              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2.5 right-2.5 bg-[#0C1E36]/90 px-2 py-0.5 rounded text-[10px] font-bold text-[#FFD700] border border-[#B89758]/50">
                  {item.mediaType}
                </div>
              </div>
              <div className="p-4 space-y-1.5">
                <h4 className="text-xs font-bold text-[#0C1E36] font-serif line-clamp-1">{item.title}</h4>
                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">{item.caption}</p>
                <div className="text-[10px] text-[#8B0000] font-semibold pt-1 border-t border-slate-100">
                  Photo by: {item.photographer || 'NCC Media Cell'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INSTITUTIONAL STATEMENT & MARCHING DRILL SHOWCASE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm">
        
        {/* Left Editorial Narrative */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
            <Flame className="w-4 h-4 text-[#B89758]" />
            <span>COMMANDER'S MANDATE & INSTITUTIONAL VALUES</span>
          </div>

          <h2 className="text-2xl md:text-4xl font-bold font-serif text-[#0C1E36] leading-snug">
            Shaping the Next Generation of Officers, Leaders & Citizens
          </h2>

          <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-sans">
            Under the command of <strong>16 Rajasthan Battalion NCC</strong> (Rajasthan Directorate), the NCC Unit at Government Engineering College Barmer stands as a symbol of rigorous discipline, physical endurance, and unwavering loyalty to the Nation.
          </p>

          {/* Key Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#FAF9F6] border border-slate-200 rounded-xl shadow-xs space-y-1">
              <div className="text-xs font-bold font-serif text-[#0C1E36] flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8B0000]" />
                <span>Squad Drill & Ceremonials</span>
              </div>
              <p className="text-[11px] text-slate-600">
                Foot drill, arms drill, ceremonial Guard of Honour, and parade turnouts.
              </p>
            </div>

            <div className="p-4 bg-[#FAF9F6] border border-slate-200 rounded-xl shadow-xs space-y-1">
              <div className="text-xs font-bold font-serif text-[#0C1E36] flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#8B0000]" />
                <span>Marksmanship & Firing</span>
              </div>
              <p className="text-[11px] text-slate-600">
                0.22 Deluxe Rifle target shooting, holding position, and grouping.
              </p>
            </div>
          </div>
        </div>

        {/* Right Photo Frame: Authentic Marching Drill */}
        <div className="lg:col-span-5 relative">
          <div className="bg-[#FAF9F6] border-2 border-[#B89758] p-3 rounded-2xl shadow-xl space-y-2">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
              <img 
                src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" 
                alt="16 Raj BN NCC Marching Drill Squad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 text-white text-xs font-serif">
                <span className="font-bold text-[#FFD700]">Squad Parade & Marching Drill</span>
                <p className="text-[10px] text-slate-300 font-sans">16 Raj BN NCC Senior Division Cadets</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WEAPONS & TACTICAL EQUIPMENT TRAINING SHOWCASE */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 space-y-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Target className="w-4 h-4 text-[#B89758]" />
              <span>MILITARY INSTRUCTION & EQUIPMENT</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              Weapons Training & Field Craft
            </h2>
          </div>
          <span className="text-xs bg-slate-100 text-[#0C1E36] font-bold px-3.5 py-1.5 rounded-lg border border-slate-300 font-mono">
            Standard NCC Army Syllabus
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: 0.22 Rifle */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
              <img 
                src="https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80" 
                alt=".22 Rifle Target Firing" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-[#8B0000] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                MARKSMANSHIP
              </div>
            </div>
            <h3 className="font-bold text-[#0C1E36] text-base font-serif">.22 Deluxe Sporting Rifle</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Primary marksmanship training rifle. Cadets learn holding, aiming, trigger operation, and 25-yard range firing grouping.
            </p>
            <div className="text-[10px] font-mono text-[#8B0000] font-bold pt-1 border-t border-slate-200">
              Calibre: 0.22" • Effective Range: 25 Yards
            </div>
          </div>

          {/* Card 2: 7.62mm SLR */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
              <img 
                src="https://images.unsplash.com/photo-1563237023-b1e970e26d8e?auto=format&fit=crop&w=600&q=80" 
                alt="7.62 SLR Tactical Rifle" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-[#0C1E36] text-[#FFD700] text-[10px] font-bold px-2 py-0.5 rounded">
                TACTICAL RIFLE
              </div>
            </div>
            <h3 className="font-bold text-[#0C1E36] text-base font-serif">7.62mm Self-Loading Rifle (SLR)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tactical rifle handling, stripping and assembling, loading/unloading drills, and ceremonial arms drill routines.
            </p>
            <div className="text-[10px] font-mono text-[#8B0000] font-bold pt-1 border-t border-slate-200">
              Weight: 4.4 kg • Magazine: 20 Rounds
            </div>
          </div>

          {/* Card 3: Map Reading & Compass */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
              <img 
                src="https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=600&q=80" 
                alt="Map Reading & Field Compass" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-[#B89758] text-[#0C1E36] text-[10px] font-bold px-2 py-0.5 rounded">
                NAVIGATION
              </div>
            </div>
            <h3 className="font-bold text-[#0C1E36] text-base font-serif">Map Reading & Compass Navigation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Prismatic compass usage, calculating grid bearings, terrain evaluation, night march navigation, and section formations.
            </p>
            <div className="text-[10px] font-mono text-[#8B0000] font-bold pt-1 border-t border-slate-200">
              Instrument: Liquid Prismatic Compass Mk III
            </div>
          </div>
        </div>
      </section>

      {/* 5. ANNUAL CAMPS & RDC SHOWCASE WITH EXACT PHOTOS */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200 pb-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Tent className="w-4 h-4 text-[#B89758]" />
              <span>ANNUAL TRAINING CAMPS (CATC / NIC / RDC)</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              Camp Expeditions & Training Camps
            </h2>
          </div>
          <button 
            onClick={() => onNavigate('camps')}
            className="text-xs font-bold font-serif text-[#8B0000] hover:text-[#0C1E36] flex items-center space-x-1"
          >
            <span>View All Camps ({camps.length}) →</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {camps.map(cmp => (
            <div key={cmp.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-video bg-slate-900">
                  <img 
                    src={
                      cmp.category === 'CATC' 
                        ? 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=600&q=80'
                        : (cmp.category === 'RDC' 
                          ? 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=600&q=80' 
                          : 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80')
                    } 
                    alt={cmp.campName} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-[#8B0000] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {cmp.category} CAMP
                  </div>
                </div>

                <div className="px-5 space-y-2">
                  <h3 className="font-bold text-[#0C1E36] text-base font-serif">{cmp.campName}</h3>
                  <div className="flex items-center space-x-2 text-[11px] text-slate-500 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#B89758]" />
                    <span>{cmp.location}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{cmp.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-slate-100 text-[11px] text-[#8B0000] font-bold">
                {cmp.achievements || `ANO: ${cmp.anoIncharge}`}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HERITAGE & STRENGTH STATS */}
      <section className="bg-[#0C1E36] text-white rounded-3xl p-8 md:p-12 space-y-8 border-2 border-[#B89758]/50 shadow-xl relative overflow-hidden">
        <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none">
          <NCCLogo size="xl" />
        </div>

        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-serif uppercase tracking-widest text-[#FFD700] font-bold">UNIT STRENGTH & ENROLMENT</span>
          <h2 className="text-2xl md:text-4xl font-bold font-serif">Active Cadet Roster (2026–27)</h2>
          <div className="w-16 h-0.5 bg-[#B89758] mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">{totalActive}</div>
            <div className="text-xs text-slate-300 font-bold uppercase">Total Enrolled Cadets</div>
            <p className="text-[10px] text-slate-400">Senior Division & Senior Wing</p>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">{year1Count}</div>
            <div className="text-xs text-slate-300 font-bold uppercase">1st Year Cadets</div>
            <p className="text-[10px] text-slate-400">Basic Drill & Theory Batch</p>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">{year2Count}</div>
            <div className="text-xs text-slate-300 font-bold uppercase">2nd Year Cadets</div>
            <p className="text-[10px] text-slate-400">B-Certificate Aspirants</p>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-1">
            <div className="text-3xl md:text-4xl font-bold text-[#FFD700] font-serif">{year3Count}</div>
            <div className="text-xs text-slate-300 font-bold uppercase">3rd Year Ranks</div>
            <p className="text-[10px] text-slate-400">SUO / JUO Senior Rank Holders</p>
          </div>
        </div>
      </section>

      {/* 7. OFFICIAL NOTICES & BULLETINS */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-[#8B0000]" />
            <h2 className="text-xl md:text-2xl font-bold font-serif text-[#0C1E36]">
              Official Circulars & Bulletins
            </h2>
          </div>
          <span className="text-xs bg-slate-100 text-[#0C1E36] font-bold px-3 py-1 rounded-lg border border-slate-300">
            {announcements.length} Published
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {announcements.length > 0 ? (
            announcements.slice(0, 4).map(anc => (
              <div key={anc.id} className="p-4 bg-[#FAF9F6] border-l-4 border-[#8B0000] rounded-r-xl space-y-2 border-y border-r border-slate-200">
                <div className="flex justify-between items-center text-[11px] text-slate-500">
                  <span className="font-bold text-[#8B0000] uppercase tracking-wider">{anc.priority} PRIORITY</span>
                  <span className="font-mono text-slate-600">{anc.publishDate}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0C1E36] font-serif">{anc.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{anc.content}</p>
                <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-200">Issued By: {anc.createdBy}</div>
              </div>
            ))
          ) : (
            <div className="col-span-full p-6 text-center text-xs text-slate-500 italic bg-[#FAF9F6] rounded-xl border border-dashed border-slate-300">
              No active circulars at this time.
            </div>
          )}
        </div>
      </section>

      {/* 8. ARCHIVAL DIRECTORY NAVIGATION */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button 
          onClick={() => onNavigate('camps')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <Tent className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">CATC & NIC Camps</div>
            <p className="text-[10px] text-slate-300">Annual Training & Cultural Camps</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('gallery')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <GalleryIcon className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">Media Archive</div>
            <p className="text-[10px] text-slate-300">Drill, Parade & Event Gallery</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('achievements')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <Award className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">Unit Honours</div>
            <p className="text-[10px] text-slate-300">Trophies & Medals Roster</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('documents')}
          className="p-5 bg-[#0C1E36] hover:bg-slate-900 text-white rounded-2xl border border-[#B89758]/50 text-left transition-all space-y-2 shadow-sm group"
        >
          <FileText className="w-6 h-6 text-[#FFD700] group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-serif font-bold text-sm">Forms & Circulars</div>
            <p className="text-[10px] text-slate-300">Official Downloads & Syllabus</p>
          </div>
        </button>
      </section>
    </div>
  );
};
