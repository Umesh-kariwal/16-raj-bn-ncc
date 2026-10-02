import React, { useState } from 'react';
import { Image as GalleryIcon, Upload } from 'lucide-react';
import { MediaItem, Album } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';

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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
            <GalleryIcon className="w-4 h-4" />
            <span>CLOUDINARY MEDIA ARCHIVE</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-serif">Photo & Video Gallery</h1>
          <p className="text-xs text-slate-500">Transformed photo archive delivered via Cloudinary CDN.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2.5 bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow min-h-[44px]">
            <Upload className="w-4 h-4 text-amber-400" />
            <span>Upload Media</span>
          </button>
        )}
      </div>

      {/* Album Selector */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-xl border border-slate-200 text-xs shadow-sm">
        <button
          onClick={() => setSelectedAlbumId('ALL')}
          className={`px-3.5 py-2 rounded-lg font-bold whitespace-nowrap min-h-[40px] ${selectedAlbumId === 'ALL' ? 'bg-[#0a192f] text-white shadow' : 'text-slate-700 hover:bg-slate-100'}`}
        >
          All Media ({media.length})
        </button>
        {albums.map(alb => (
          <button
            key={alb.id}
            onClick={() => setSelectedAlbumId(alb.id)}
            className={`px-3.5 py-2 rounded-lg font-bold whitespace-nowrap min-h-[40px] ${selectedAlbumId === alb.id ? 'bg-[#0a192f] text-white shadow' : 'text-slate-700 hover:bg-slate-100'}`}
          >
            {alb.title}
          </button>
        ))}
      </div>

      {/* Media Grid (Thumbnails Prioritized + Lazy Loading) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredMedia.length > 0 ? (
          filteredMedia.map(item => (
            <div key={item.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm group space-y-2">
              <div className="relative aspect-video bg-slate-100 overflow-hidden">
                <img
                  src={item.thumbnailUrl || item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-slate-900/80 px-2 py-0.5 rounded text-[10px] font-bold text-amber-400 border border-slate-700">
                  {item.mediaType}
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                <p className="text-xs text-slate-600 line-clamp-2">{item.caption}</p>
                
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                  <span>By: {item.photographer || 'NCC Media Team'}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-xs text-slate-500 italic bg-white rounded-xl border border-dashed border-slate-300">
            No gallery media available.
          </div>
        )}
      </div>
    </div>
  );
};
