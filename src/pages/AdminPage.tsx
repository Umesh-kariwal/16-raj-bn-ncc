import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Users, 
  CheckSquare, 
  History, 
  Save, 
  Download, 
  Database, 
  AlertCircle 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { storageAdapter } from '../services/storageAdapter';
import { SchoolUnitConfig } from '../types';

export const AdminPage: React.FC = () => {
  const { unitConfig, updateUnitConfig } = useApp();
  const { currentUser } = useAuth();

  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'SETTINGS' | 'AUDIT_LOGS'>('DASHBOARD');
  
  // Settings Form State
  const [configForm, setConfigForm] = useState<SchoolUnitConfig>({ ...unitConfig });
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const cadets = storageAdapter.getCadets();
  const classes = storageAdapter.getClasses();
  const auditLogs = storageAdapter.getSystemAuditLogs();

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateUnitConfig(configForm);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleExportFullDatabaseBackup = () => {
    const backupData = {
      unitConfig: storageAdapter.getUnitConfig(),
      academicSessions: storageAdapter.getAcademicSessions(),
      cadets: storageAdapter.getCadets(),
      classes: storageAdapter.getClasses(),
      attendanceRecords: storageAdapter.getAttendanceRecords(),
      attendanceAuditLogs: storageAdapter.getAttendanceAuditLogs(),
      camps: storageAdapter.getCamps(),
      events: storageAdapter.getEvents(),
      announcements: storageAdapter.getAnnouncements(),
      albums: storageAdapter.getAlbums(),
      media: storageAdapter.getMedia(),
      alumni: storageAdapter.getAlumni(),
      achievements: storageAdapter.getAchievements(),
      documents: storageAdapter.getDocuments(),
      systemAuditLogs: storageAdapter.getSystemAuditLogs(),
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `16Raj_NCC_Database_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
            <Settings className="w-4 h-4" />
            <span>UNIT SYSTEM MANAGEMENT</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-serif">Admin Control Panel</h1>
          <p className="text-xs text-slate-600">Institutional settings, unit metadata, database backup, and security audit logs.</p>
        </div>

        <button
          onClick={handleExportFullDatabaseBackup}
          className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-lg flex items-center space-x-2 shadow transition-colors"
        >
          <Database className="w-4 h-4" />
          <span>Export Full JSON Database Backup</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-2 text-xs">
        <button
          onClick={() => setActiveTab('DASHBOARD')}
          className={`px-4 py-2 font-bold rounded-lg transition-colors ${
            activeTab === 'DASHBOARD' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Institutional Dashboard
        </button>
        <button
          onClick={() => setActiveTab('SETTINGS')}
          className={`px-4 py-2 font-bold rounded-lg transition-colors ${
            activeTab === 'SETTINGS' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Unit Metadata Settings
        </button>
        <button
          onClick={() => setActiveTab('AUDIT_LOGS')}
          className={`px-4 py-2 font-bold rounded-lg transition-colors ${
            activeTab === 'AUDIT_LOGS' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          System Audit Trail ({auditLogs.length})
        </button>
      </div>

      {/* TAB 1: INSTITUTIONAL DASHBOARD (Requirement 31) */}
      {activeTab === 'DASHBOARD' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase">Total Cadets</div>
              <div className="text-3xl font-bold text-navy-950 font-mono">{cadets.length}</div>
              <div className="text-[10px] text-slate-500">1st, 2nd, 3rd Year + Alumni</div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase">Classes Session Records</div>
              <div className="text-3xl font-bold text-sky-800 font-mono">{classes.length}</div>
              <div className="text-[10px] text-slate-500">Recorded Drill & Theory sessions</div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase">Audit Log Entries</div>
              <div className="text-3xl font-bold text-emerald-800 font-mono">{auditLogs.length}</div>
              <div className="text-[10px] text-slate-500">System & Attendance actions</div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase">Active Academic Year</div>
              <div className="text-xl font-bold text-slate-900 font-mono">2026–27</div>
              <div className="text-[10px] text-emerald-700 font-bold">Active Session</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: UNIT METADATA CONFIGURATION (Requirement 38) */}
      {activeTab === 'SETTINGS' && (
        <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-xs shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 font-serif border-b border-slate-200 pb-3">
            Dynamic Institution & Unit Configuration
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">NCC Unit Designation Name:</label>
              <input
                type="text"
                required
                value={configForm.unitName}
                onChange={(e) => setConfigForm({ ...configForm, unitName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Affiliated College Name:</label>
              <input
                type="text"
                required
                value={configForm.collegeName}
                onChange={(e) => setConfigForm({ ...configForm, collegeName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">ANO Incharge Name & Rank:</label>
              <input
                type="text"
                required
                value={configForm.anoName}
                onChange={(e) => setConfigForm({ ...configForm, anoName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Official Unit Contact Email:</label>
              <input
                type="email"
                required
                value={configForm.contactEmail}
                onChange={(e) => setConfigForm({ ...configForm, contactEmail: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-800"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-semibold mb-1">Institutional Motto (English / Hindi):</label>
              <input
                type="text"
                required
                value={configForm.motto}
                onChange={(e) => setConfigForm({ ...configForm, motto: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-800"
              />
            </div>
          </div>

          {saveSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded text-xs font-semibold flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Unit settings updated successfully! Header and footer will dynamically adapt.</span>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-navy-900 hover:bg-navy-950 text-white font-bold text-xs uppercase tracking-wider rounded shadow flex items-center space-x-2 transition-colors"
            >
              <Save className="w-4 h-4 text-amber-400" />
              <span>Save Unit Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: SYSTEM AUDIT TRAIL LOGS (Requirement 29) */}
      {activeTab === 'AUDIT_LOGS' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
            <History className="w-5 h-5 text-amber-700" />
            <span>Administrative Operation Audit Logs</span>
          </h3>

          <div className="space-y-2">
            {auditLogs.map(log => (
              <div key={log.id} className="bg-slate-50 p-3.5 rounded border border-slate-200 text-xs flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">
                    <span className="text-amber-800 font-mono">[{log.action}]</span> {log.targetEntity} — Target ID: {log.targetId || 'N/A'}
                  </div>
                  <div className="text-slate-600 text-[11px] mt-0.5">Executed By: {log.userEmail}</div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  {new Date(log.timestamp).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
