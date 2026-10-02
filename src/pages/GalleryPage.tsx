import React, { useState } from 'react';
import { Image as GalleryIcon, Upload, Camera } from 'lucide-react';
import { MediaItem, Album } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';
import { NCCLogo } from '../components/NCCLogo';

export const GalleryPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [albums] = useState<Album[]>(() => storageAdapter.getAlbums());
  const [media] = useState<MediaItem[]>(() => storageAdapter.getMedia());
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('ALL');

  const filteredMedia = selectedAlbumId === 'ALL'
    ? media.filter(m => m.isPublic || hasPermission('CADET'))
    : media.filter(m => m.albumId === selectedAlbumId && (m.isPublic || hasPermission('CADET')));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#8B0000] font-bold text-xs uppercase tracking-wider font-serif">
            <Camera className="w-4 h-4 text-[#B89758]" />
            <span>OFFICIAL UNIT MEDIA REPOSITORY</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0C1E36] font-serif">Photo & Video Gallery</h1>
          <p className="text-xs text-slate-500">Official photo archive of parade drills, camps, weapons range firing, and national events.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow min-h-[44px] border border-[#B89758]">
            <Upload className="w-4 h-4 text-[#FFD700]" />
            <span>Upload Media</span>
          </button>
        )}
      </div>

      {/* Album Selector */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs shadow-sm font-serif">
        <button
          onClick={() => setSelectedAlbumId('ALL')}
          className={`px-4 py-2.5 rounded-xl font-bold whitespace-nowrap min-h-[40px] transition-all ${
            selectedAlbumId === 'ALL' 
              ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          All Media ({media.length})
        </button>
        {albums.map(alb => (
          <button
            key={alb.id}
            onClick={() => setSelectedAlbumId(alb.id)}
            className={`px-4 py-2.5 rounded-xl font-bold whitespace-nowrap min-h-[40px] transition-all ${
              selectedAlbumId === alb.id 
                ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {alb.title}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredMedia.length > 0 ? (
          filteredMedia.map(item => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm group space-y-2 flex flex-col justify-between">
              <div>
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#0C1E36]/90 px-2 py-0.5 rounded text-[10px] font-bold text-[#FFD700] border border-[#B89758]/50">
                    {item.mediaType}
                  </div>
                </div>

                <div className="p-4 space-y-1.5">
                  <h4 className="text-sm font-bold text-[#0C1E36] font-serif line-clamp-1">{item.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{item.caption}</p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 flex items-center justify-between text-[11px] text-[#8B0000] font-semibold border-t border-slate-100">
                <span>By: {item.photographer || 'NCC Media Cell'}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-2xl border border-dashed border-slate-300">
            No gallery media available for this album.
          </div>
        )}
      </div>
    </div>
  );
};
