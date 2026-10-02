import React, { useState } from 'react';
import { 
  Shield, 
  Target, 
  Compass, 
  Award, 
  RotateCw, 
  Check, 
  Zap, 
  BookOpen, 
  Info, 
  Crosshair, 
  Flame,
  CheckCircle2
} from 'lucide-react';
import { NCCLogo } from '../components/NCCLogo';

export const ArmouryPage: React.FC = () => {
  const [isUniformFlipped, setIsUniformFlipped] = useState<boolean>(false);

  const toggleUniformFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsUniformFlipped(prev => !prev);
  };

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      
      {/* 1. Page Header Banner */}
      <div className="bg-white p-6 md:p-10 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-[#8B0000]/10 border border-[#8B0000]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#8B0000] uppercase font-serif">
            <Shield className="w-4 h-4 text-[#B89758]" />
            <span>OFFICIAL BATTALION ARMOURY & UNIFORM SPECIFICATIONS</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-[#0C1E36] font-serif leading-tight">
            16 Raj BN NCC Weapons & Uniform Chronicle
          </h1>
          <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
            Official military inventory, small-arms marksmanship specifications, cadet uniform guidelines, and tactical field equipment of Government Engineering College, Barmer.
          </p>
        </div>

        <div className="flex-shrink-0 bg-[#0C1E36] text-white p-4 rounded-2xl border border-[#B89758] flex flex-col items-center justify-center text-center shadow-md">
          <NCCLogo size="md" />
          <span className="text-[11px] font-serif font-bold text-[#FFD700] mt-2 uppercase tracking-wider">
            16 RAJ BN NCC
          </span>
          <span className="text-[10px] text-slate-300">BARMER ARMOURY</span>
        </div>
      </div>

      {/* 2. OFFICIAL CADET UNIFORM SPECIFICATIONS & INTERACTIVE INSPECTOR */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 space-y-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Award className="w-4 h-4 text-[#B89758]" />
              <span>DGNCC CADET DRESS CODE & ACCOUTREMENTS</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              Official Cadet Drill Uniform Specifications
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Click the uniform card below to flip between <strong>Front Profile View</strong> and <strong>Back Profile View</strong>.
            </p>
          </div>
          <button 
            onClick={toggleUniformFlip}
            className="px-4 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-[#FFD700] font-serif font-bold text-xs rounded-xl flex items-center space-x-2 border border-[#B89758] shadow min-h-[40px] whitespace-nowrap self-start md:self-auto"
          >
            <span>Flip Profile View ({isUniformFlipped ? 'Showing Back' : 'Showing Front'})</span>
            <RotateCw className="w-4 h-4 text-[#FFD700]" />
          </button>
        </div>

        {/* Uniform Inspector Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive 3D Flip Card for Uniform Images */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div 
              className="group h-[640px] [perspective:1000px] cursor-pointer"
              onClick={toggleUniformFlip}
            >
              <div 
                className={`relative h-full w-full rounded-3xl transition-all duration-700 [transform-style:preserve-3d] shadow-lg border-2 border-[#B89758] ${
                  isUniformFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                
                {/* FRONT FACE: Uniform Front View */}
                <div className="absolute inset-0 h-full w-full rounded-3xl bg-[#FAF9F6] [backface-visibility:hidden] p-4 flex flex-col justify-between overflow-hidden">
                  <div className="relative h-full w-full rounded-2xl overflow-hidden bg-white border border-slate-200 flex items-center justify-center p-2">
                    <img 
                      src="/images/ncc_uniform_front.webp" 
                      alt="NCC Cadet Uniform Front View Specifications" 
                      className="max-h-full max-w-full object-contain drop-shadow-md rounded-lg"
                    />
                    
                    {/* Badge Overlay */}
                    <div className="absolute top-3 left-3 bg-[#0C1E36] text-[#FFD700] text-[10px] font-bold font-serif px-3 py-1 rounded-md border border-[#B89758] shadow-sm">
                      FRONT PROFILE VIEW
                    </div>

                    <div className="absolute bottom-3 right-3 bg-[#8B0000] text-white text-[10px] font-serif font-bold px-3 py-1.5 rounded-lg border border-[#FFD700] shadow-md flex items-center space-x-1.5">
                      <span>Click Card to Flip Back View</span>
                      <RotateCw className="w-3.5 h-3.5 text-[#FFD700]" />
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Uniform Back View */}
                <div className="absolute inset-0 h-full w-full rounded-3xl bg-[#0C1E36] [transform:rotateY(180deg)] [backface-visibility:hidden] p-4 flex flex-col justify-between overflow-hidden">
                  <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-900 border border-[#B89758]/50 flex items-center justify-center p-2">
                    <img 
                      src="/images/ncc_uniform_back.webp" 
                      alt="NCC Cadet Uniform Back View Specifications" 
                      className="max-h-full max-w-full object-contain drop-shadow-md rounded-lg"
                    />

                    {/* Badge Overlay */}
                    <div className="absolute top-3 left-3 bg-[#8B0000] text-white text-[10px] font-bold font-serif px-3 py-1 rounded-md border border-[#FFD700] shadow-sm">
                      BACK PROFILE VIEW
                    </div>

                    <div className="absolute bottom-3 right-3 bg-[#0C1E36] text-[#FFD700] text-[10px] font-serif font-bold px-3 py-1.5 rounded-lg border border-[#B89758] shadow-md flex items-center space-x-1.5">
                      <span>Click Card to Flip Front View</span>
                      <RotateCw className="w-3.5 h-3.5 text-[#FFD700]" />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Detailed Uniform Breakdown & Dress Code Regulations */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold font-serif text-[#0C1E36] flex items-center space-x-2">
                  <Award className="w-5 h-5 text-[#8B0000]" />
                  <span>DGNCC Authorized Uniform Articles</span>
                </h3>
                <p className="text-xs text-slate-600 font-sans mt-1">
                  Every Senior Division (SD) cadet of 16 Raj BN NCC is inspected for turn-out perfection before parades.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                
                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-[#0C1E36] font-serif flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>Dark Green Beret & Red Plume</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Woollen beret with brass NCC insignia badge & official red plume (hackle) mounted above left eye.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-[#0C1E36] font-serif flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>NCC Tri-Color Scarf</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Ceremonial neck scarf featuring Army Red, Navy Blue, and Air Force Sky Blue stripes.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-[#0C1E36] font-serif flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>Red Ceremonial Sash</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Worn across right shoulder to left hip with gold tassel fringe for NCO/SUO ceremonial ranks.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-[#0C1E36] font-serif flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>Hackel Dori (Lanyard)</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Woven maroon/gold lanyard looped over left shoulder with pocket whistle attachment.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-[#0C1E36] font-serif flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>Web Belt with NCC Logo</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Black/khaki canvas web belt with polished brass buckle featuring embossed NCC emblem.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-[#0C1E36] font-serif flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>Shine Polished DMS Shoes</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Direct Moulded Sole (DMS) high-ankle parade boots kept in mirror-polished condition.</p>
                </div>

              </div>
            </div>

            <div className="bg-[#0C1E36] text-white p-4 rounded-2xl border border-[#B89758] space-y-1.5">
              <div className="text-xs font-bold font-serif text-[#FFD700] uppercase tracking-wider flex items-center space-x-1.5">
                <Info className="w-4 h-4 text-[#FFD700]" />
                <span>Uniform Maintenance Standard</span>
              </div>
              <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                Trousers and shirt must be crisp khaki drill fabric, starched and ironed with double creases. Epaulettes, nameplate, and shoulder titles must strictly adhere to DGNCC Army Wing Standing Orders.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. BATTALION WEAPONS & SMALL ARMS INVENTORY */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 space-y-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Target className="w-4 h-4 text-[#B89758]" />
              <span>MILITARY SMALL-ARMS & RANGE INSTRUCTION</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              16 Raj BN Armoury Small-Arms Roster
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Authorized training small-arms utilized for cadet target marksmanship, weapon handling drills, and annual firing camps.
            </p>
          </div>
          <span className="text-xs bg-[#0C1E36] text-[#FFD700] font-serif font-bold px-3.5 py-1.5 rounded-lg border border-[#B89758]">
            Army Wing Approved Syllabus
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Weapon 1: .22 Deluxe Rifle */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-[#0C1E36] text-[#FFD700] flex items-center justify-center font-bold">
                  <Target className="w-5 h-5" />
                </div>
                <span className="bg-[#8B0000] text-white text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#FFD700] font-mono">
                  TARGET RIFLE
                </span>
              </div>

              <div>
                <h3 className="font-bold text-[#0C1E36] text-lg font-serif">.22 Deluxe Sporting Rifle</h3>
                <p className="text-xs text-slate-500 font-mono">Primary Marksmanship & Firing Range Rifle</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                The primary marksmanship training weapon for all Senior Division cadets. Used at the 25-yard range for prone position target firing, grouping practice, and sight adjustment instruction.
              </p>

              <div className="space-y-1.5 text-[11px] font-mono text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Calibre:</span>
                  <span className="font-bold text-[#0C1E36]">0.22" (5.56 mm)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Effective Range:</span>
                  <span className="font-bold text-[#0C1E36]">25 Yards (23 m)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Muzzle Velocity:</span>
                  <span className="font-bold text-[#0C1E36]">270 m/s</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Magazine Capacity:</span>
                  <span className="font-bold text-[#0C1E36]">5 Rounds</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Weight:</span>
                  <span className="font-bold text-[#0C1E36]">3.9 kg</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#8B0000] font-bold font-serif flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-[#B89758]" />
              <span>Training: Prone Position Target Grouping</span>
            </div>
          </div>

          {/* Weapon 2: 7.62mm SLR */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-[#8B0000] text-white flex items-center justify-center font-bold">
                  <Shield className="w-5 h-5" />
                </div>
                <span className="bg-[#0C1E36] text-[#FFD700] text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#B89758] font-mono">
                  TACTICAL RIFLE
                </span>
              </div>

              <div>
                <h3 className="font-bold text-[#0C1E36] text-lg font-serif">7.62mm Self-Loading Rifle (SLR)</h3>
                <p className="text-xs text-slate-500 font-mono">Squad Battle & Ceremonial Arms Rifle</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Standard tactical semi-automatic rifle used for teaching rifle stripping and assembling, loading/unloading drills, bayonet fighting posture, and ceremonial Guard of Honour parades.
              </p>

              <div className="space-y-1.5 text-[11px] font-mono text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Calibre:</span>
                  <span className="font-bold text-[#0C1E36]">7.62 mm NATO</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Effective Range:</span>
                  <span className="font-bold text-[#0C1E36]">300 Yards (275 m)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Magazine Capacity:</span>
                  <span className="font-bold text-[#0C1E36]">20 Rounds Box</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Muzzle Velocity:</span>
                  <span className="font-bold text-[#0C1E36]">815 m/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Weight:</span>
                  <span className="font-bold text-[#0C1E36]">4.4 kg</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#8B0000] font-bold font-serif flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-[#B89758]" />
              <span>Training: Stripping, Assembling & Arms Drill</span>
            </div>
          </div>

          {/* Weapon 3: .22 No. 2 MK IV */}
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-[#B89758] text-[#0C1E36] flex items-center justify-center font-bold">
                  <Crosshair className="w-5 h-5" />
                </div>
                <span className="bg-slate-800 text-slate-200 text-[10px] font-bold px-2.5 py-1 rounded-md border border-slate-600 font-mono">
                  BOLT-ACTION
                </span>
              </div>

              <div>
                <h3 className="font-bold text-[#0C1E36] text-lg font-serif">.22 No. 2 MK IV Target Rifle</h3>
                <p className="text-xs text-slate-500 font-mono">Precision Bolt-Action Range Rifle</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Heavy-barrel bolt action precision rifle utilized during Inter-Battalion Firing Competitions (TSC) to train sharpshooter cadets in breathing control and trigger press.
              </p>

              <div className="space-y-1.5 text-[11px] font-mono text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Calibre:</span>
                  <span className="font-bold text-[#0C1E36]">0.22" Long Rifle</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Effective Range:</span>
                  <span className="font-bold text-[#0C1E36]">25 Yards (23 m)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Action Type:</span>
                  <span className="font-bold text-[#0C1E36]">Single Shot Bolt</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Sights:</span>
                  <span className="font-bold text-[#0C1E36]">Aperture Iron Sight</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Weight:</span>
                  <span className="font-bold text-[#0C1E36]">3.8 kg</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#8B0000] font-bold font-serif flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-[#B89758]" />
              <span>Training: TSC Sharpshooting Competition</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. TACTICAL FIELD INSTRUMENTS & NAVIGATION EQUIPMENT */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 space-y-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs font-serif uppercase tracking-widest text-[#8B0000] font-bold">
              <Compass className="w-4 h-4 text-[#B89758]" />
              <span>FIELD CRAFT & NIGHT NAVIGATION INSTRUMENTS</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0C1E36]">
              Tactical Field & Navigation Equipment
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#0C1E36] text-[#FFD700] flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0C1E36] text-base font-serif">Prismatic Compass Liquid Mk III</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Liquid-filled magnetic prismatic compass used by cadets during night march exercises to find forward bearings, back bearings, and set map north.
            </p>
            <div className="text-[11px] font-mono text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
              Usage: Setting Map North & Grid Bearing
            </div>
          </div>

          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#8B0000] text-white flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0C1E36] text-base font-serif">1:50,000 Topographical Survey Maps</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Official Survey of India 1:50,000 scale topographical sheets for evaluating contour lines, dead ground, relief features, and grid references.
            </p>
            <div className="text-[11px] font-mono text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
              Usage: 6-Figure Grid Reference & Terrain Study
            </div>
          </div>

          <div className="bg-[#FAF9F6] border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#B89758] text-[#0C1E36] flex items-center justify-center font-bold">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0C1E36] text-base font-serif">Field Camping & Haversack Gear</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Includes ground sheet, mess tin set, web pack, water bottle with felt cover, and field bivouac tent pitching equipment for CATC camps.
            </p>
            <div className="text-[11px] font-mono text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
              Usage: 10-Day Field Camp Living & Marching
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
