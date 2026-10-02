import React from 'react';
import { Shield, Mail, Phone, MapPin, ExternalLink, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NCCLogo } from './NCCLogo';

export const OfficialFooter: React.FC = () => {
  const { unitConfig } = useApp();

  return (
    <footer className="relative bg-[#0C1E36] text-slate-200 border-t-4 border-[#B89758] pt-12 pb-24 md:pb-12 mt-20 no-print">
      
      {/* NCC Tri-Color Accent Line at Top of Footer */}
      <div className="absolute top-0 left-0 right-0 h-1 flex">
        <div className="w-1/3 h-full bg-[#B71C1C]" />
        <div className="w-1/3 h-full bg-[#0C1E36]" />
        <div className="w-1/3 h-full bg-[#0288D1]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 font-sans text-xs">
        
        {/* Col 1: Official Unit Identity */}
        <div className="space-y-4">
          <NCCLogo size="md" showText={false} />
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white font-serif">{unitConfig.unitName}</h3>
            <p className="text-xs text-[#FFD700] font-serif italic font-bold">"{unitConfig.motto}"</p>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            National Cadet Corps (NCC) Senior Division & Senior Wing Unit affiliated with 16 Rajasthan Battalion. Grooming youth into patriotic, disciplined military leaders.
          </p>
        </div>

        {/* Col 2: Institutional Contact & Administration */}
        <div className="space-y-3">
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-[#FFD700] border-b border-slate-700 pb-2">
            Battalion Administration
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-[#B89758] flex-shrink-0 mt-0.5" />
              <span>{unitConfig.collegeName}, {unitConfig.address}</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#B89758] flex-shrink-0" />
              <a href={`mailto:${unitConfig.contactEmail}`} className="hover:text-[#FFD700] underline">
                {unitConfig.contactEmail}
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#B89758] flex-shrink-0" />
              <a href="tel:+919460394649" className="hover:text-[#FFD700] font-bold font-mono">
                +91 9460394649
              </a>
            </li>
            <li className="text-slate-300 pt-1 text-[11px] border-t border-slate-700/60">
              <strong className="text-white">ANO Incharge:</strong> {unitConfig.anoName}
            </li>
          </ul>
        </div>

        {/* Col 3: Official Ministry & Directorate Portals */}
        <div className="space-y-3">
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-[#FFD700] border-b border-slate-700 pb-2">
            Government Portals
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="https://indiancc.nic.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD700] flex items-center space-x-2 text-slate-300">
                <ExternalLink className="w-3.5 h-3.5 text-[#B89758]" />
                <span>Directorate General NCC (DGNCC)</span>
              </a>
            </li>
            <li>
              <a href="https://mod.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD700] flex items-center space-x-2 text-slate-300">
                <ExternalLink className="w-3.5 h-3.5 text-[#B89758]" />
                <span>Ministry of Defence, India</span>
              </a>
            </li>
            <li>
              <a href="https://hte.rajasthan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD700] flex items-center space-x-2 text-slate-300">
                <ExternalLink className="w-3.5 h-3.5 text-[#B89758]" />
                <span>Dept of Higher Education Rajasthan</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Official Portal Architecture */}
        <div className="space-y-3 bg-slate-900/80 p-4 rounded-xl border border-slate-700 text-xs">
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-[#FFD700] flex items-center space-x-1.5">
            <Shield className="w-4 h-4 text-[#B89758]" />
            <span>Digital Unit Portal</span>
          </h4>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Official College NCC Management Portal built for cadet master rosters, roll call parade attendance, training sessions, and digital archiving.
          </p>
          <div className="text-[10px] text-[#FFD700] font-serif font-bold italic pt-1">
            "Duty, Discipline and Honor"
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-400 font-serif">
        <p>© {new Date().getFullYear()} {unitConfig.unitName} — {unitConfig.collegeName}. All Rights Reserved.</p>
        <p className="text-[11px] text-slate-500 mt-1 font-sans">
          Designed and engineered for official college NCC administration, character building, and national service.
        </p>
      </div>
    </footer>
  );
};
