import React, { useState } from 'react';
import { FileText, Download, Lock, Shield, HardDrive } from 'lucide-react';
import { DocumentRecord } from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { useAuth } from '../context/AuthContext';

export const DocumentsPage: React.FC = () => {
  const { hasPermission } = useAuth();
  const [documents] = useState<DocumentRecord[]>(() => storageAdapter.getDocuments());

  const visibleDocs = documents.filter(doc => hasPermission(doc.accessRole));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
        <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
          <FileText className="w-4 h-4" />
          <span>DIGITAL DOCUMENT ARCHIVE</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 font-serif">Forms, Handbooks & Notices</h1>
        <p className="text-xs text-slate-600">Controlled repository for enrolment forms, circulars, and drill manuals.</p>
      </div>

      <div className="space-y-3">
        {visibleDocs.map(doc => (
          <div key={doc.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 shadow-sm hover:border-slate-300 transition-colors">
            <div className="flex items-center space-x-3.5">
              <div className="p-3 bg-slate-100 text-navy-800 rounded-lg border border-slate-200">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {doc.category}
                  </span>
                  <span className="text-[10px] text-slate-500">Role Required: {doc.accessRole}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{doc.title}</h4>
                <div className="text-[11px] text-slate-500">Size: {doc.fileSize} • Uploaded by {doc.uploadedBy} on {doc.createdAt}</div>
              </div>
            </div>

            <button className="px-3.5 py-2 bg-navy-800 hover:bg-navy-900 text-white rounded text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-sm">
              <Download className="w-4 h-4 text-amber-400" />
              <span>Download</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
