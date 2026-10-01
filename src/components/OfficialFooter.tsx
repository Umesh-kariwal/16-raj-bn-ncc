import React from 'react';
import { Shield, Mail, Phone, MapPin, ExternalLink, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OfficialFooter: React.FC = () => {
  const { unitConfig } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-10 pb-24 md:pb-12 mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Unit Identity */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-red-800 to-sky-700 border border-amber-500 flex items-center justify-center text-amber-400 font-bold text-sm">
              16R
            </div>
            <span className="text-lg font-bold text-white font-serif">{unitConfig.unitName}</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            National Cadet Corps (NCC) Unit affiliated with Rajasthan Battalion. Dedicated to building character, discipline, leadership, and selfless service among student cadets.
          </p>
          <div className="text-xs font-serif italic text-amber-400 font-medium">
            "{unitConfig.motto}"
          </div>
        </div>

        {/* Col 2: Institutional Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
            Unit Administration
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>{unitConfig.collegeName}, {unitConfig.address}</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <a href={`mailto:${unitConfig.contactEmail}`} className="hover:text-amber-400 underline">
                {unitConfig.contactEmail}
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>{unitConfig.contactPhone}</span>
            </li>
            <li className="text-slate-400 pt-1 text-[11px]">
              <strong>ANO Incharge:</strong> {unitConfig.anoName}
            </li>
          </ul>
        </div>

        {/* Col 3: Institutional Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2">
            Official Portals
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="https://indiancc.nic.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center space-x-1 text-slate-300">
                <ExternalLink className="w-3 h-3 text-slate-500" />
                <span>Directorate General NCC (DGNCC)</span>
              </a>
            </li>
            <li>
              <a href="https://mod.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center space-x-1 text-slate-300">
                <ExternalLink className="w-3 h-3 text-slate-500" />
                <span>Ministry of Defence, India</span>
              </a>
            </li>
            <li>
              <a href="https://hte.rajasthan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center space-x-1 text-slate-300">
                <ExternalLink className="w-3 h-3 text-slate-500" />
                <span>Department of Higher Education Rajasthan</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Zero Cost Architecture & Handover Status */}
        <div className="space-y-3 bg-slate-900/60 p-3.5 rounded border border-slate-800 text-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Zero-Cost Architecture</span>
          </h4>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Targeting ₹0/month operating cost using Netlify Serverless Free Tier, Neon PostgreSQL Free Tier, and Cloudinary CDN.
          </p>
          <div className="pt-1 text-[10px] text-slate-300 border-t border-slate-800">
            Dedicated Unit Account: <code className="text-amber-300">{unitConfig.contactEmail}</code>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-300">
        <p>© {new Date().getFullYear()} {unitConfig.unitName} — {unitConfig.collegeName}. All Rights Reserved.</p>
        <p className="text-[11px] text-slate-300 mt-1">
          Designed and engineered with military discipline, security, and institutional integrity.
        </p>
      </div>
    </footer>
  );
};
