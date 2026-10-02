import React, { useState } from 'react';
import { 
  CheckSquare, 
  Plus, 
  QrCode, 
  FileSpreadsheet, 
  Printer, 
  Download, 
  Edit3, 
  CheckCircle2, 
  XCircle, 
  Filter, 
  Search, 
  AlertTriangle, 
  WifiOff,
  UserCheck,
  UserX
} from 'lucide-react';
import { 
  ClassSession, 
  Cadet, 
  AttendanceRecord, 
  AttendanceStatus, 
  YearLevel, 
  TrainingType 
} from '../types';
import { storageAdapter } from '../services/storageAdapter';
import { ExportService } from '../services/exportService';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { QRAttendanceModal } from '../components/QRAttendanceModal';
import { AttendanceAuditModal } from '../components/AttendanceAuditModal';

export const AttendancePage: React.FC = () => {
  const { hasPermission, currentUser } = useAuth();
  const { unitConfig, isOnline, triggerRefresh } = useApp();

  // State
  const [classes, setClasses] = useState<ClassSession[]>(() => storageAdapter.getClasses());
  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'MARK' | 'REGISTER' | 'ANALYTICS' | 'AUDIT_LOGS'>('MARK');
  
  // Search & Filter state for Mark tab
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals state
  const [showNewClassModal, setShowNewClassModal] = useState<boolean>(false);
  const [showQRModal, setShowQRModal] = useState<boolean>(false);
  const [editingRecord, setEditingRecord] = useState<{ rec: AttendanceRecord; cdt: Cadet } | null>(null);

  // New Class Form State
  const [newClassForm, setNewClassForm] = useState({
    yearLevel: '1st Year' as YearLevel,
    trainingType: 'Drill' as TrainingType,
    topic: 'Squad Drill & Parade Movements',
    instructorName: currentUser.name || 'Capt. Institutional ANO Incharge',
    location: 'College Parade Ground',
    classDate: new Date().toISOString().split('T')[0],
    startTime: '07:00',
    durationHours: 2.0
  });

  // Roll call local marking state
  const selectedClass = classes.find(c => c.id === selectedClassId) || classes[0] || null;
  const cadets = storageAdapter.getCadets().filter(c => selectedClass ? c.currentYearLevel === selectedClass.yearLevel : true);
  const existingRecords = storageAdapter.getAttendanceRecords(selectedClass?.id);

  // Filtered cadets for search
  const filteredCadets = cadets.filter(c => 
    c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.regimentalNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.rank.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Local transient status map before submission
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>(() => {
    const map: Record<string, AttendanceStatus> = {};
    existingRecords.forEach(r => { map[r.cadetId] = r.status; });
    cadets.forEach(c => { if (!map[c.id]) map[c.id] = 'PRESENT'; }); // Default Present
    return map;
  });

  // Compute Live Counters
  const presentCount = Object.values(attendanceMap).filter(s => s === 'PRESENT').length;
  const absentCount = Object.values(attendanceMap).filter(s => s === 'ABSENT').length;
  const leaveCount = Object.values(attendanceMap).filter(s => s === 'LEAVE').length;

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: ClassSession = {
      id: `cls-${Date.now()}`,
      academicSessionId: 'session-2026-27',
      yearLevel: newClassForm.yearLevel,
      trainingType: newClassForm.trainingType,
      topic: newClassForm.topic,
      instructorName: newClassForm.instructorName,
      location: newClassForm.location,
      classDate: newClassForm.classDate,
      startTime: newClassForm.startTime,
      durationHours: newClassForm.durationHours,
      totalEnrolled: 0,
      presentCount: 0,
      absentCount: 0,
      leaveCount: 0,
      qrSessionCode: `QR-${Date.now()}`,
      createdBy: currentUser.id
    };

    storageAdapter.addClass(newSession);
    const updatedClasses = storageAdapter.getClasses();
    setClasses(updatedClasses);
    setSelectedClassId(newSession.id);
    setShowNewClassModal(false);
  };

  const handleStatusChange = (cadetId: string, status: AttendanceStatus) => {
    setAttendanceMap(prev => ({ ...prev, [cadetId]: status }));
  };

  const handleMarkAllPresent = () => {
    const updated: Record<string, AttendanceStatus> = {};
    cadets.forEach(c => { updated[c.id] = 'PRESENT'; });
    setAttendanceMap(updated);
  };

  const handleMarkAllAbsent = () => {
    const updated: Record<string, AttendanceStatus> = {};
    cadets.forEach(c => { updated[c.id] = 'ABSENT'; });
    setAttendanceMap(updated);
  };

  const handleSubmitAttendance = () => {
    if (!selectedClass) return;

    const payload = Object.entries(attendanceMap).map(([cadetId, status]) => ({ cadetId, status }));
    
    // Save to storage (handles offline pending state if offline)
    storageAdapter.saveAttendance(selectedClass.id, payload, currentUser.name, !isOnline);

    triggerRefresh();
    setClasses(storageAdapter.getClasses());
    setActiveTab('REGISTER');
  };

  const handleExportXLSX = () => {
    if (!selectedClass) return;
    const records = storageAdapter.getAttendanceRecords(selectedClass.id);
    ExportService.exportAttendanceToXLSX(selectedClass, cadets, records, unitConfig);
  };

  const handleExportHTML = () => {
    if (!selectedClass) return;
    const records = storageAdapter.getAttendanceRecords(selectedClass.id);
    ExportService.downloadHTMLRegister(selectedClass, cadets, records, unitConfig);
  };

  const handlePrintA4 = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in pb-24 md:pb-12">
      
      {/* Offline Status Alert Banner */}
      {!isOnline && (
        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg shadow-sm flex items-start space-x-3 no-print">
          <WifiOff className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900">
            <strong className="font-bold block text-sm">Offline Mode Active</strong>
            Attendance submitted offline will save locally and sync automatically when internet connection returns.
          </div>
        </div>
      )}

      {/* Light Institutional Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm no-print">
        <div>
          <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
            <CheckSquare className="w-4 h-4" />
            <span>OFFICIAL ATTENDANCE SYSTEM</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-serif">Roll Call & Attendance Register</h1>
          <p className="text-xs text-slate-500">Mobile-first single-handed marking, session QR self check-in, and A4 printable registers.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {hasPermission('INSTRUCTOR') && (
            <button
              onClick={() => setShowNewClassModal(true)}
              className="px-4 py-2.5 bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow transition-colors min-h-[44px]"
            >
              <Plus className="w-4 h-4 text-amber-400" />
              <span>Start New Training Class</span>
            </button>
          )}

          {selectedClass && (
            <button
              onClick={() => setShowQRModal(true)}
              className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold text-xs rounded-lg flex items-center space-x-1.5 transition-colors min-h-[44px]"
            >
              <QrCode className="w-4 h-4 text-amber-600" />
              <span>Session QR Code</span>
            </button>
          )}
        </div>
      </div>

      {/* Class Session Selector & View Tabs */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider whitespace-nowrap">Select Session:</label>
          <select
            value={selectedClassId}
            onChange={(e) => {
              setSelectedClassId(e.target.value);
              const recs = storageAdapter.getAttendanceRecords(e.target.value);
              const map: Record<string, AttendanceStatus> = {};
              recs.forEach(r => { map[r.cadetId] = r.status; });
              setAttendanceMap(map);
            }}
            className="bg-slate-50 border border-slate-300 text-slate-900 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:border-amber-600 w-full md:max-w-md truncate min-h-[44px]"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.classDate} — {c.trainingType} ({c.yearLevel}): {c.topic}
              </option>
            ))}
          </select>
        </div>

        {/* View Tabs */}
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setActiveTab('MARK')}
            className={`px-3.5 py-2 rounded-md font-bold transition-all whitespace-nowrap min-h-[40px] ${
              activeTab === 'MARK' ? 'bg-[#0a192f] text-white shadow' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            Mark Roll Call
          </button>
          <button
            onClick={() => setActiveTab('REGISTER')}
            className={`px-3.5 py-2 rounded-md font-bold transition-all whitespace-nowrap min-h-[40px] ${
              activeTab === 'REGISTER' ? 'bg-[#0a192f] text-white shadow' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            Print Register
          </button>
          <button
            onClick={() => setActiveTab('AUDIT_LOGS')}
            className={`px-3.5 py-2 rounded-md font-bold transition-all whitespace-nowrap min-h-[40px] ${
              activeTab === 'AUDIT_LOGS' ? 'bg-[#0a192f] text-white shadow' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            Audit History
          </button>
        </div>
      </div>

      {/* Selected Class Session Details Header */}
      {selectedClass && (
        <div className="bg-[#0a192f] text-white rounded-xl p-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs shadow-md border-t-2 border-amber-500 no-print">
          <div>
            <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Training & Topic:</span>
            <span className="text-amber-400 font-bold text-sm">{selectedClass.trainingType}</span>
            <span className="text-slate-200 block font-medium truncate">{selectedClass.topic}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Date & Time:</span>
            <span className="text-white font-bold">{selectedClass.classDate} @ {selectedClass.startTime}</span>
            <span className="text-slate-300 block">{selectedClass.durationHours} Hours Duration</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Year & Location:</span>
            <span className="text-white font-bold">{selectedClass.yearLevel}</span>
            <span className="text-slate-300 block">{selectedClass.location}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Instructor:</span>
            <span className="text-amber-400 font-bold">{selectedClass.instructorName}</span>
          </div>
        </div>
      )}

      {/* TAB 1: MARK ATTENDANCE (Mobile-First Workflow - Requirement 9 & 10) */}
      {activeTab === 'MARK' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 space-y-5 shadow-sm no-print">
          
          {/* Quick Action Toolbar & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            {/* Live Count Indicators */}
            <div className="flex items-center space-x-2 text-xs font-bold">
              <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Present: {presentCount}</span>
              </span>
              <span className="bg-rose-100 text-rose-900 border border-rose-300 px-3 py-1.5 rounded-full flex items-center space-x-1">
                <XCircle className="w-4 h-4 text-rose-700" />
                <span>Absent: {absentCount}</span>
              </span>
              {leaveCount > 0 && (
                <span className="bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-full">
                  Leave: {leaveCount}
                </span>
              )}
            </div>

            {/* Quick Bulk Action Buttons */}
            {hasPermission('INSTRUCTOR') && (
              <div className="flex space-x-2">
                <button
                  onClick={handleMarkAllPresent}
                  className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold rounded-lg flex items-center space-x-1 min-h-[44px]"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Mark All Present</span>
                </button>

                <button
                  onClick={handleMarkAllAbsent}
                  className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 text-xs font-bold rounded-lg flex items-center space-x-1 min-h-[44px]"
                >
                  <UserX className="w-4 h-4" />
                  <span>Mark All Absent</span>
                </button>
              </div>
            )}
          </div>

          {/* Search Input for Roster */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search cadet by Name or Regimental Number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-600 min-h-[44px]"
            />
          </div>

          {/* Cadet Roster Card List (Mobile-Optimized Single Handed Access) */}
          <div className="space-y-2.5">
            {filteredCadets.length > 0 ? (
              filteredCadets.map((cadet, idx) => {
                const currentStatus = attendanceMap[cadet.id] || 'PRESENT';
                return (
                  <div 
                    key={cadet.id}
                    className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-mono text-slate-400 font-bold w-6">{idx + 1}.</span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                            {cadet.rank}
                          </span>
                          <h4 className="font-bold text-slate-900 text-sm">{cadet.fullName}</h4>
                        </div>
                        <div className="text-slate-600 font-mono text-xs mt-0.5">{cadet.regimentalNo} • {cadet.company}</div>
                      </div>
                    </div>

                    {/* Touch Toggle Action Buttons (Touch Target >= 44px) */}
                    {hasPermission('INSTRUCTOR') ? (
                      <div className="flex space-x-2 self-end sm:self-auto w-full sm:w-auto">
                        <button
                          onClick={() => handleStatusChange(cadet.id, 'PRESENT')}
                          className={`flex-1 sm:flex-initial px-4 py-2.5 text-xs font-bold rounded-lg border transition-all min-h-[44px] flex items-center justify-center space-x-1 ${
                            currentStatus === 'PRESENT'
                              ? 'bg-emerald-700 text-white border-emerald-800 shadow-md font-extrabold'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <span>✓ Present</span>
                        </button>
                        <button
                          onClick={() => handleStatusChange(cadet.id, 'ABSENT')}
                          className={`flex-1 sm:flex-initial px-4 py-2.5 text-xs font-bold rounded-lg border transition-all min-h-[44px] flex items-center justify-center space-x-1 ${
                            currentStatus === 'ABSENT'
                              ? 'bg-rose-700 text-white border-rose-800 shadow-md font-extrabold'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <span>○ Absent</span>
                        </button>
                        <button
                          onClick={() => handleStatusChange(cadet.id, 'LEAVE')}
                          className={`flex-1 sm:flex-initial px-3 py-2.5 text-xs font-bold rounded-lg border transition-all min-h-[44px] flex items-center justify-center ${
                            currentStatus === 'LEAVE'
                              ? 'bg-amber-700 text-white border-amber-800 shadow-md font-extrabold'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <span>L Leave</span>
                        </button>
                      </div>
                    ) : (
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        currentStatus === 'PRESENT' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-rose-100 text-rose-800 border border-rose-300'
                      }`}>
                        {currentStatus}
                      </span>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 italic bg-slate-50 rounded-xl border border-dashed border-slate-300">
                No cadets found matching search criteria.
              </div>
            )}
          </div>

          {/* Sticky Mobile Submit Bar (Requirement 10) */}
          {hasPermission('INSTRUCTOR') && (
            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                onClick={handleSubmitAttendance}
                className="w-full sm:w-auto px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-md flex items-center justify-center space-x-2 min-h-[48px]"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Submit {cadets.length} Attendance Records</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: OFFICIAL PRINTABLE REGISTER & EXPORTS (Requirement 13) */}
      {activeTab === 'REGISTER' && selectedClass && (
        <div className="space-y-6">
          {/* Export Action Bar (No-Print) */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap justify-between items-center gap-3 no-print">
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Official Register Export Formats:
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handlePrintA4}
                className="px-4 py-2.5 bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow min-h-[44px]"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>Print Official A4 Register</span>
              </button>

              <button
                onClick={handleExportXLSX}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow min-h-[44px]"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Export XLSX</span>
              </button>

              <button
                onClick={handleExportHTML}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-xs rounded-lg flex items-center space-x-1.5 shadow min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                <span>Download HTML</span>
              </button>
            </div>
          </div>

          {/* Official Printable Register Document */}
          <div className="bg-white text-slate-950 p-6 md:p-8 rounded-xl shadow-lg space-y-6 border border-slate-300 print-container">
            
            {/* Printable Header Block */}
            <div className="print-header text-center border-b-2 border-slate-950 pb-4 space-y-1">
              <h1 className="text-xl font-bold font-serif uppercase tracking-wider text-slate-950">{unitConfig.unitName}</h1>
              <h2 className="text-sm font-semibold font-serif text-slate-800">{unitConfig.collegeName}</h2>
              <h3 className="text-xs font-bold text-amber-900 uppercase tracking-widest pt-1">OFFICIAL TRAINING & ATTENDANCE REGISTER</h3>
            </div>

            {/* Metadata Summary Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-slate-50 p-4 rounded-lg border border-slate-300">
              <div><strong>Training Type:</strong> {selectedClass.trainingType}</div>
              <div><strong>Date & Time:</strong> {selectedClass.classDate} @ {selectedClass.startTime}</div>
              <div><strong>Year Level:</strong> {selectedClass.yearLevel}</div>
              <div><strong>Duration:</strong> {selectedClass.durationHours} Hours</div>
              <div><strong>Instructor:</strong> {selectedClass.instructorName}</div>
              <div><strong>Location:</strong> {selectedClass.location}</div>
              <div className="col-span-2"><strong>Topic:</strong> {selectedClass.topic}</div>
            </div>

            {/* Cadet Roll Call Table */}
            <table className="w-full border-collapse border border-slate-950 text-xs print-table">
              <thead>
                <tr className="bg-slate-100 text-slate-950 uppercase text-[11px]">
                  <th className="border border-slate-950 p-2 text-center w-12">S.No.</th>
                  <th className="border border-slate-950 p-2 text-left">Regimental Number</th>
                  <th className="border border-slate-950 p-2 text-center w-16">Rank</th>
                  <th className="border border-slate-950 p-2 text-left">Cadet Full Name</th>
                  <th className="border border-slate-950 p-2 text-center w-16">Company</th>
                  <th className="border border-slate-950 p-2 text-center w-24">Attendance Status</th>
                  <th className="border border-slate-950 p-2 text-center w-28">Signature / Remarks</th>
                </tr>
              </thead>
              <tbody>
                {cadets.map((cadet, idx) => {
                  const rec = existingRecords.find(r => r.cadetId === cadet.id);
                  const status = rec ? rec.status : (attendanceMap[cadet.id] || 'PRESENT');
                  return (
                    <tr key={cadet.id} className="hover:bg-slate-50">
                      <td className="border border-slate-950 p-2 text-center font-mono">{idx + 1}</td>
                      <td className="border border-slate-950 p-2 font-mono font-bold text-slate-900">{cadet.regimentalNo}</td>
                      <td className="border border-slate-950 p-2 text-center font-bold">{cadet.rank}</td>
                      <td className="border border-slate-950 p-2 font-medium">{cadet.fullName}</td>
                      <td className="border border-slate-950 p-2 text-center">{cadet.company}</td>
                      <td className={`border border-slate-950 p-2 text-center font-bold uppercase ${
                        status === 'PRESENT' ? 'text-emerald-800' : status === 'ABSENT' ? 'text-red-800' : 'text-amber-800'
                      }`}>
                        {status}
                      </td>
                      <td className="border border-slate-950 p-2 text-center text-slate-400"></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Print Signatures Block */}
            <div className="print-signatures pt-10 flex justify-between items-end text-xs">
              <div className="text-center w-40 border-t border-slate-950 pt-2 font-bold">
                Signature of Instructor / ANO
              </div>
              <div className="text-center w-40 border-t border-slate-950 pt-2 font-bold">
                Commanding Officer Stamp
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT HISTORY LOGS */}
      {activeTab === 'AUDIT_LOGS' && selectedClass && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm no-print">
          <h3 className="text-lg font-bold text-slate-900 font-serif">Immutable Attendance Audit Logs</h3>
          <p className="text-xs text-slate-500">Every edit or status update is permanently recorded for institutional accountability.</p>
          <div className="text-xs text-slate-600 bg-slate-50 p-4 rounded-lg border border-slate-200 italic">
            Audit logs are active and recorded for all instructor sessions.
          </div>
        </div>
      )}

      {/* MODALS */}
      {showNewClassModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in no-print">
          <div className="bg-white text-slate-900 rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <h3 className="text-lg font-bold font-serif text-[#0a192f] border-b border-slate-200 pb-2">Start New NCC Training Class Session</h3>
            <form onSubmit={handleCreateClass} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Target Cadet Year Level</label>
                <select 
                  value={newClassForm.yearLevel}
                  onChange={(e) => setNewClassForm({...newClassForm, yearLevel: e.target.value as YearLevel})}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 font-medium min-h-[44px]"
                >
                  <option value="1st Year">1st Year Cadets</option>
                  <option value="2nd Year">2nd Year Cadets</option>
                  <option value="3rd Year">3rd Year Cadets</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Training Subject / Type</label>
                <select 
                  value={newClassForm.trainingType}
                  onChange={(e) => setNewClassForm({...newClassForm, trainingType: e.target.value as TrainingType})}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 font-medium min-h-[44px]"
                >
                  <option value="Drill">Drill Practice</option>
                  <option value="Theory">Theory & General Knowledge</option>
                  <option value="Weapon Training">Weapon Training (.22 Rifle)</option>
                  <option value="Map Reading">Map Reading & Navigation</option>
                  <option value="Field Craft">Field Craft & Battle Craft</option>
                  <option value="Firing">Firing Practice</option>
                  <option value="Physical">Physical Training (PT)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Lesson Topic</label>
                <input 
                  type="text"
                  required
                  value={newClassForm.topic}
                  onChange={(e) => setNewClassForm({...newClassForm, topic: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 font-medium min-h-[44px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Class Date</label>
                  <input 
                    type="date"
                    required
                    value={newClassForm.classDate}
                    onChange={(e) => setNewClassForm({...newClassForm, classDate: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 font-medium min-h-[44px]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Start Time</label>
                  <input 
                    type="time"
                    required
                    value={newClassForm.startTime}
                    onChange={(e) => setNewClassForm({...newClassForm, startTime: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 font-medium min-h-[44px]"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowNewClassModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded font-bold hover:bg-slate-200 min-h-[44px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0a192f] text-white rounded font-bold hover:bg-slate-800 min-h-[44px]"
                >
                  Create Training Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Modal */}
      {showQRModal && selectedClass && (
        <QRAttendanceModal 
          isOpen={showQRModal} 
          onClose={() => setShowQRModal(false)} 
          classSession={selectedClass} 
        />
      )}
    </div>
  );
};
