import React, { useState } from 'react';
import { Image as GalleryIcon, Upload, Tag, Film, Lock, Eye } from 'lucide-react';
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 p-6 rounded-xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <GalleryIcon className="w-4 h-4" />
            <span>CLOUDINARY MEDIA ARCHIVE</span>
          </div>
          <h1 className="text-2xl font-bold text-white font-serif">Photo & Video Gallery</h1>
          <p className="text-xs text-slate-400">High-resolution transformed photos and camp videos delivered via Cloudinary CDN.</p>
        </div>

        {hasPermission('INSTRUCTOR') && (
          <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow">
            <Upload className="w-4 h-4" />
            <span>Upload Media (Cloudinary)</span>
          </button>
        )}
      </div>

      {/* Album Selector */}
      <div className="flex overflow-x-auto space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800 text-xs">
        <button
          onClick={() => setSelectedAlbumId('ALL')}
          className={`px-3.5 py-1.5 rounded font-bold whitespace-nowrap ${selectedAlbumId === 'ALL' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
        >
          All Media ({media.length})
        </button>
        {albums.map(alb => (
          <button
            key={alb.id}
            onClick={() => setSelectedAlbumId(alb.id)}
            className={`px-3.5 py-1.5 rounded font-bold whitespace-nowrap ${selectedAlbumId === alb.id ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
          >
            {alb.title}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredMedia.map(item => (
          <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl group space-y-2">
            <div className="relative aspect-video bg-slate-950 overflow-hidden">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-bold text-amber-400 border border-slate-800">
                {item.mediaType}
              </div>
            </div>

            <div className="p-4 space-y-1.5">
              <h4 className="text-sm font-bold text-white line-clamp-1">{item.title}</h4>
              <p className="text-xs text-slate-300 line-clamp-2">{item.caption}</p>
              
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                <span>By: {item.photographer || 'NCC Media Team'}</span>
                <span>{item.uploadedAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
