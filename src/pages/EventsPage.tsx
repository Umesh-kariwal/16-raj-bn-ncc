import React, { useState } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { EventItem } from '../types';
import { storageAdapter } from '../services/storageAdapter';

export const EventsPage: React.FC = () => {
  const [events] = useState<EventItem[]>(() => storageAdapter.getEvents());

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
        <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
          <Calendar className="w-4 h-4" />
          <span>INSTITUTIONAL EVENTS & CEREMONIES</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 font-serif">Unit Events & Parades</h1>
        <p className="text-xs text-slate-500">Independence Day, Republic Day, Blood Donation, and Social Service drives.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.length > 0 ? (
          events.map(evt => (
            <div key={evt.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
              {evt.coverImageUrl && (
                <img src={evt.coverImageUrl} alt={evt.title} className="w-full h-48 object-cover border-b border-slate-200" />
              )}
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-0.5 rounded font-bold uppercase">
                    {evt.category}
                  </span>
                  <span className="text-amber-800 font-mono font-bold">{evt.eventDate}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif">{evt.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{evt.description}</p>
                
                <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-200">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-700" />
                    <span>{evt.location}</span>
                  </div>
                  <div className="flex items-center space-x-1 font-semibold text-emerald-800">
                    <Users className="w-3.5 h-3.5" />
                    <span>{evt.participantsCount || 40}+ Cadets</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-xl border border-dashed border-slate-300">
            No institutional events published yet.
          </div>
        )}
      </div>
    </div>
  );
};
