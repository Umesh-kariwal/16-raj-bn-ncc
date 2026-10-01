import React, { useState } from 'react';
import { Calendar, MapPin, Users, Plus, Shield } from 'lucide-react';
import { EventItem } from '../types';
import { storageAdapter } from '../services/storageAdapter';

export const EventsPage: React.FC = () => {
  const [events] = useState<EventItem[]>(() => storageAdapter.getEvents());

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-1">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Calendar className="w-4 h-4" />
          <span>INSTITUTIONAL EVENTS & CEREMONIES</span>
        </div>
        <h1 className="text-2xl font-bold text-white font-serif">Unit Events & Parades</h1>
        <p className="text-xs text-slate-400">Independence Day, Republic Day, Blood Donation, and Social Service drives.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map(evt => (
          <div key={evt.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col justify-between">
            {evt.coverImageUrl && (
              <img src={evt.coverImageUrl} alt={evt.title} className="w-full h-48 object-cover border-b border-slate-800" />
            )}
            <div className="p-6 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="bg-sky-950 text-sky-400 border border-sky-800 px-2 py-0.5 rounded font-bold uppercase">
                  {evt.category}
                </span>
                <span className="text-amber-400 font-mono font-bold">{evt.eventDate}</span>
              </div>
              <h3 className="text-lg font-bold text-white font-serif">{evt.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{evt.description}</p>
              
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{evt.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{evt.participantsCount || 40}+ Cadets</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
