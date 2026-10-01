import React, { useState } from 'react';
import { X, ShieldAlert, History, Save } from 'lucide-react';
import { AttendanceRecord, Cadet, AttendanceStatus } from '../types';
import { storageAdapter } from '../services/storageAdapter';

interface AttendanceAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: AttendanceRecord | null;
  cadet: Cadet | null;
  editorName: string;
  editorId: string;
  onSuccess: () => void;
}

export const AttendanceAuditModal: React.FC<AttendanceAuditModalProps> = ({
  isOpen,
  onClose,
  record,
  cadet,
  editorName,
  editorId,
  onSuccess
}) => {
  const [newStatus, setNewStatus] = useState<AttendanceStatus>(record?.status || 'ABSENT');
  const [reason, setReason] = useState<string>('');
  const [error, setError] = useState<string>('');

  if (!isOpen || !record || !cadet) return null;

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError('A valid justification/reason is required for official audit compliance.');
      return;
    }

    storageAdapter.editAttendanceWithAudit(
      record.id,
      newStatus,
      editorId,
      editorName,
      reason.trim()
    );

    setReason('');
    setError('');
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-red-950 to-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
            <History className="w-5 h-5 text-amber-500" />
            <span>AUDITED ATTENDANCE EDIT</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSaveEdit} className="p-6 space-y-4 text-xs">
          
          {/* Cadet Information Box */}
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
            <div className="text-white font-bold text-sm">{cadet.fullName}</div>
            <div className="text-amber-400 font-mono text-[11px]">{cadet.regimentalNo} • {cadet.rank}</div>
            <div className="text-slate-400 text-[11px]">Current Recorded Status: <span className="font-bold text-slate-200">{record.status}</span></div>
          </div>

          {/* New Status Selection */}
          <div className="space-y-1.5">
            <label className="block text-slate-300 font-semibold">New Attendance Status:</label>
            <div className="grid grid-cols-3 gap-2">
              {(['PRESENT', 'ABSENT', 'LEAVE'] as AttendanceStatus[]).map((status) => (
                <button
                  type="button"
                  key={status}
                  onClick={() => setNewStatus(status)}
                  className={`py-2 text-xs font-bold rounded border transition-colors ${
                    newStatus === status
                      ? status === 'PRESENT'
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                        : status === 'ABSENT'
                          ? 'bg-red-600 text-white border-red-500 shadow'
                          : 'bg-amber-600 text-white border-amber-500 shadow'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Mandatory Reason Input */}
          <div className="space-y-1.5">
            <label className="block text-slate-300 font-semibold">
              Mandatory Edit Justification / Reason <span className="text-red-400">*</span>
            </label>
            <textarea
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Medical leave slip submitted to ANO office, Duty at Camp, Administrative correction..."
              className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 text-xs"
            />
            <p className="text-[10px] text-slate-400 italic">
              * Official requirement: This justification will be logged permanently in the unit audit trail with your account identity and timestamp.
            </p>
          </div>

          {error && (
            <div className="bg-red-950/80 border border-red-700 p-2.5 rounded text-red-300 text-[11px] flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded flex items-center space-x-1.5 shadow"
            >
              <Save className="w-4 h-4" />
              <span>Commit Audited Edit</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
