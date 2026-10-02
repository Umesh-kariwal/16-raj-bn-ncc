import React from 'react';
import { Shield, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OfficialFooter: React.FC = () => {
  const { unitConfig } = useApp();

  return (
    <footer className="bg-forest-dark text-parchment/80 border-t-2 border-brass/50 pt-12 pb-24 md:pb-12 mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 font-sans text-xs">
        
        {/* Col 1: Unit Identity */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-olive-dark border border-brass flex items-center justify-center text-parchment font-serif font-bold text-xs">
              16R
            </div>
            <span className="text-base font-bold text-parchment font-serif">{unitConfig.unitName}</span>
          </div>
          <p className="text-xs text-parchment/70 leading-relaxed">
            National Cadet Corps (NCC) Unit affiliated with 16 Rajasthan Battalion. Dedicated to character building, physical endurance, and national service.
          </p>
          <div className="text-xs font-serif italic text-brass-light font-medium">
            "{unitConfig.motto}"
          </div>
        </div>

        {/* Col 2: Institutional Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-brass-light border-b border-forest-light pb-2">
            Battalion Administration
          </h4>
          <ul className="space-y-2 text-xs text-parchment/80">
            <li className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-brass-light flex-shrink-0 mt-0.5" />
              <span>{unitConfig.collegeName}, {unitConfig.address}</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-brass-light flex-shrink-0" />
              <a href={`mailto:${unitConfig.contactEmail}`} className="hover:text-brass-light underline">
                {unitConfig.contactEmail}
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-brass-light flex-shrink-0" />
              <span>{unitConfig.contactPhone}</span>
            </li>
            <li className="text-parchment/60 pt-1 text-[11px]">
              <strong className="text-parchment">ANO Incharge:</strong> {unitConfig.anoName}
            </li>
          </ul>
        </div>

        {/* Col 3: Official Portals */}
        <div className="space-y-3">
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-brass-light border-b border-forest-light pb-2">
            Official References
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="https://indiancc.nic.in" target="_blank" rel="noopener noreferrer" className="hover:text-brass-light flex items-center space-x-1.5 text-parchment/80">
                <ExternalLink className="w-3.5 h-3.5 text-brass/70" />
                <span>Directorate General NCC (DGNCC)</span>
              </a>
            </li>
            <li>
              <a href="https://mod.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-brass-light flex items-center space-x-1.5 text-parchment/80">
                <ExternalLink className="w-3.5 h-3.5 text-brass/70" />
                <span>Ministry of Defence, India</span>
              </a>
            </li>
            <li>
              <a href="https://hte.rajasthan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-brass-light flex items-center space-x-1.5 text-parchment/80">
                <ExternalLink className="w-3.5 h-3.5 text-brass/70" />
                <span>Dept of Higher Education Rajasthan</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Institutional Architecture */}
        <div className="space-y-3 bg-forest/80 p-4 rounded border border-brass/30 text-xs">
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-brass-light flex items-center space-x-1">
            <Shield className="w-3.5 h-3.5 text-brass" />
            <span>Unit Digital Portal</span>
          </h4>
          <p className="text-[11px] text-parchment/70 leading-relaxed">
            Official College NCC Management System for cadet rosters, roll call parade attendance, training sessions, and digital archiving.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10 pt-6 border-t border-forest-light/60 text-center text-xs text-parchment/60 font-serif">
        <p>© {new Date().getFullYear()} {unitConfig.unitName} — {unitConfig.collegeName}. All Rights Reserved.</p>
        <p className="text-[11px] text-parchment/50 mt-1 font-sans">
          Designed and engineered for official college NCC administration, character building, and national service.
        </p>
      </div>
    </footer>
  );
};
