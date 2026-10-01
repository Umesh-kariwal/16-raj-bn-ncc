import React, { useState, useEffect } from 'react';
import { X, QrCode, Clock, CheckCircle2, ShieldAlert, Copy, RefreshCw } from 'lucide-react';
import QRCode from 'qrcode';
import { ClassSession } from '../types';

interface QRAttendanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  classSession: ClassSession | null;
}

export const QRAttendanceModal: React.FC<QRAttendanceModalProps> = ({ isOpen, onClose, classSession }) => {
  const [qrImageUrl, setQrImageUrl] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 Minutes (900 seconds)
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && classSession) {
      const qrData = JSON.stringify({
        classId: classSession.id,
        topic: classSession.topic,
        code: classSession.qrSessionCode || `QR-${classSession.id}-${Date.now()}`,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
      });

      QRCode.toDataURL(qrData, { width: 300, margin: 2 }, (err, url) => {
        if (!err && url) {
          setQrImageUrl(url);
        }
      });

      setTimeLeft(900);
    }
  }, [isOpen, classSession]);

  useEffect(() => {
    if (!isOpen || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, timeLeft]);

  if (!isOpen || !classSession) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const directLink = `${window.location.origin}/#attendance-scan?session=${classSession.id}&code=${classSession.qrSessionCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(directLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
            <QrCode className="w-5 h-5 text-amber-500" />
            <span>SESSION QR ATTENDANCE CODE</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-center space-y-4">
          <div className="bg-slate-950/70 p-3 rounded border border-slate-800 text-xs text-slate-300">
            <p className="font-bold text-white text-sm">{classSession.topic}</p>
            <p>{classSession.trainingType} • {classSession.yearLevel} • Instructor: {classSession.instructorName}</p>
          </div>

          {/* QR Code Graphic Container */}
          <div className="bg-white p-4 rounded-xl inline-block shadow-xl border-4 border-amber-500/40 relative">
            {qrImageUrl ? (
              <img src={qrImageUrl} alt="Attendance QR Code" className="w-56 h-56 mx-auto" />
            ) : (
              <div className="w-56 h-56 flex items-center justify-center text-slate-500 text-xs">
                Generating QR Code...
              </div>
            )}
            {timeLeft <= 0 && (
              <div className="absolute inset-0 bg-slate-950/90 rounded-lg flex flex-col items-center justify-center text-red-400 p-4 space-y-2">
                <ShieldAlert className="w-10 h-10 text-red-500 animate-bounce" />
                <span className="font-bold text-sm">QR Code Expired</span>
                <span className="text-[11px] text-slate-400">Generate a new code to continue cadet attendance</span>
              </div>
            )}
          </div>

          {/* Timer Display */}
          <div className="flex items-center justify-center space-x-2 text-xs">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-slate-400">Time Remaining:</span>
            <span className={`font-mono font-bold text-sm px-2 py-0.5 rounded ${timeLeft < 120 ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-slate-800 text-amber-400'}`}>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>

          {/* Direct Link Share Option */}
          <div className="pt-2">
            <button
              onClick={handleCopyLink}
              className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-semibold flex items-center justify-center space-x-2 transition-colors border border-slate-700"
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-400" />}
              <span>{copied ? 'Direct Link Copied!' : 'Copy Session Link for Cadets'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-between items-center text-xs">
          <span className="text-slate-400 text-[11px]">Time-limited session token</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
