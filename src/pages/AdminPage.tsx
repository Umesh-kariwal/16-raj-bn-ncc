import React, { useState, useMemo } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Users, 
  CheckSquare, 
  History, 
  Save, 
  Download, 
  Database, 
  AlertCircle,
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  FileSpreadsheet,
  Upload,
  UserCheck,
  UserX,
  AlertTriangle,
  RefreshCw,
  X,
  Check,
  Shield,
  Star
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { storageAdapter } from '../services/storageAdapter';
import { Cadet, SchoolUnitConfig, YearLevel, CadetStatus } from '../types';
import { CadetRankBadge } from '../components/CadetRankBadge';

export const AdminPage: React.FC = () => {
  const { unitConfig, updateUnitConfig } = useApp();
  const { currentUser } = useAuth();

  const [activeTab, setActiveTab] = useState<'CADET_MANAGEMENT' | 'DASHBOARD' | 'SETTINGS' | 'AUDIT_LOGS'>('CADET_MANAGEMENT');

  // Cadets Local State (reloads from storageAdapter)
  const [cadets, setCadets] = useState<Cadet[]>(() => storageAdapter.getCadets());

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [tempFilter, setTempFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Modal States
  const [isCadetModalOpen, setIsCadetModalOpen] = useState<boolean>(false);
  const [editingCadet, setEditingCadet] = useState<Cadet | null>(null);

  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [viewingCadet, setViewingCadet] = useState<Cadet | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [deletingCadet, setDeletingCadet] = useState<Cadet | null>(null);

  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);
  const [importText, setImportText] = useState<string>('');
  const [importResult, setImportResult] = useState<{ added: number; skipped: number } | null>(null);

  // Settings Form State
  const [configForm, setConfigForm] = useState<SchoolUnitConfig>({ ...unitConfig });
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Form State for Add/Edit Cadet
  const [formData, setFormData] = useState<Partial<Cadet>>({
    fullName: '',
    regimentalNo: '',
    rank: 'Cadet',
    currentYearLevel: '1st Year',
    division: 'SD',
    company: 'A Coy',
    bloodGroup: 'B+',
    status: 'Active',
    contactNo: '',
    email: ''
  });
  const [formError, setFormError] = useState<string>('');

  const classes = storageAdapter.getClasses();
  const auditLogs = storageAdapter.getSystemAuditLogs();

  const refreshCadetData = () => {
    setCadets(storageAdapter.getCadets());
  };

  // Filtered Cadets
  const filteredCadets = useMemo(() => {
    return cadets.filter(c => {
      // Search Match
      const matchesSearch = 
        !searchTerm.trim() ||
        c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.regimentalNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.rank && c.rank.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (c.division && c.division.toLowerCase().includes(searchTerm.toLowerCase()));

      // Year Filter
      const matchesYear = yearFilter === 'ALL' || c.currentYearLevel === yearFilter;

      // Temp Regt No Filter
      const isTemp = c.isTemporaryRegimentNumber || c.regimentalNo.toUpperCase().startsWith('TEMP-NCC');
      const matchesTemp = 
        tempFilter === 'ALL' || 
        (tempFilter === 'TEMP_ONLY' && isTemp) || 
        (tempFilter === 'VERIFIED_ONLY' && !isTemp);

      // Status Filter
      const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;

      return matchesSearch && matchesYear && matchesTemp && matchesStatus;
    });
  }, [cadets, searchTerm, yearFilter, tempFilter, statusFilter]);

  // Statistics
  const totalCadetsCount = cadets.length;
  const year1Count = cadets.filter(c => c.currentYearLevel === '1st Year').length;
  const year2Count = cadets.filter(c => c.currentYearLevel === '2nd Year').length;
  const year3Count = cadets.filter(c => c.currentYearLevel === '3rd Year').length;
  const tempRegtCount = cadets.filter(c => c.isTemporaryRegimentNumber || c.regimentalNo.toUpperCase().startsWith('TEMP-NCC')).length;

  // Open Modal for Add
  const handleOpenAddModal = () => {
    setEditingCadet(null);
    setFormData({
      fullName: '',
      regimentalNo: `TEMP-NCC-${(cadets.length + 1).toString().padStart(4, '0')}`,
      rank: 'Cadet',
      currentYearLevel: '1st Year',
      division: 'SD',
      company: 'A Coy',
      bloodGroup: 'B+',
      status: 'Active',
      contactNo: '',
      email: ''
    });
    setFormError('');
    setIsCadetModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (cadet: Cadet) => {
    setEditingCadet(cadet);
    setFormData({ ...cadet });
    setFormError('');
    setIsCadetModalOpen(true);
  };

  // Generate Temp Number
  const handleGenerateTempNumber = () => {
    const nextNum = (cadets.length + 1).toString().padStart(4, '0');
    setFormData(prev => ({ ...prev, regimentalNo: `TEMP-NCC-${nextNum}` }));
  };

  // Submit Add / Edit Cadet
  const handleSaveCadetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.fullName || !formData.fullName.trim()) {
      setFormError('Cadet full name is required.');
      return;
    }
    if (!formData.regimentalNo || !formData.regimentalNo.trim()) {
      setFormError('Regiment number is required.');
      return;
    }

    const cleanRegNo = formData.regimentalNo.trim().toUpperCase();

    // Check duplicate regiment number
    const duplicate = cadets.find(c => c.id !== (editingCadet ? editingCadet.id : '') && c.regimentalNo.toUpperCase() === cleanRegNo);
    if (duplicate) {
      setFormError(`Regiment number "${cleanRegNo}" is already assigned to cadet "${duplicate.fullName}". Regiment numbers must be unique.`);
      return;
    }

    const isTemp = cleanRegNo.startsWith('TEMP-NCC');

    if (editingCadet) {
      // Update existing cadet
      storageAdapter.updateCadet(editingCadet.id, {
        ...formData,
        fullName: formData.fullName.trim(),
        regimentalNo: cleanRegNo,
        isTemporaryRegimentNumber: isTemp
      });
    } else {
      // Create new cadet
      const newCadet: Cadet = {
        id: `cdt-${Date.now()}`,
        fullName: formData.fullName.trim(),
        regimentalNo: cleanRegNo,
        rank: formData.rank || 'Cadet',
        company: formData.company || 'A Coy',
        bloodGroup: formData.bloodGroup || 'B+',
        joiningYear: formData.joiningYear || (formData.currentYearLevel === '3rd Year' ? 2024 : (formData.currentYearLevel === '2nd Year' ? 2025 : 2026)),
        currentYearLevel: formData.currentYearLevel as YearLevel || '1st Year',
        status: (formData.status as CadetStatus) || 'Active',
        division: formData.division || (cleanRegNo.includes('SW') ? 'SW' : 'SD'),
        isTemporaryRegimentNumber: isTemp,
        contactNo: formData.contactNo || '',
        email: formData.email || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      storageAdapter.saveCadet(newCadet);
    }

    refreshCadetData();
    setIsCadetModalOpen(false);
  };

  // Execute Delete Cadet
  const handleConfirmDelete = () => {
    if (deletingCadet) {
      storageAdapter.deleteCadet(deletingCadet.id);
      refreshCadetData();
      setIsDeleteModalOpen(false);
      setDeletingCadet(null);
    }
  };

  // CSV Export
  const handleExportCadetsCSV = () => {
    const headers = ['S.No.', 'Full Name', 'Regiment Number', 'Year Level', 'Rank', 'Division', 'Company', 'Status', 'Is Temporary'];
    const rows = filteredCadets.map((c, idx) => [
      idx + 1,
      `"${c.fullName.replace(/"/g, '""')}"`,
      `"${c.regimentalNo}"`,
      `"${c.currentYearLevel}"`,
      `"${c.rank}"`,
      `"${c.division || 'SD'}"`,
      `"${c.company}"`,
      `"${c.status}"`,
      c.isTemporaryRegimentNumber ? 'YES' : 'NO'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `16Raj_NCC_Cadets_Roster_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV Import Parse & Process
  const handleProcessCSVImport = () => {
    if (!importText.trim()) return;

    const lines = importText.trim().split('\n');
    const rawList: Partial<Cadet>[] = [];

    lines.forEach(line => {
      const parts = line.split(',').map(s => s.trim().replace(/^["']|["']$/g, ''));
      if (parts.length >= 1 && parts[0].toUpperCase() !== 'NAME' && parts[0].toUpperCase() !== 'FULL NAME') {
        const name = parts[0];
        const regNo = parts[1] || '';
        const year = parts[2] || '1st Year';
        const rank = parts[3] || 'Cadet';
        const div = parts[4] || (regNo.includes('SW') ? 'SW' : 'SD');

        if (name) {
          rawList.push({
            fullName: name,
            regimentalNo: regNo,
            currentYearLevel: (['1st Year', '2nd Year', '3rd Year'].includes(year) ? year : '1st Year') as YearLevel,
            rank: rank || 'Cadet',
            division: div
          });
        }
      }
    });

    const res = storageAdapter.importCadets(rawList);
    setImportResult(res);
    refreshCadetData();
    setTimeout(() => {
      setIsImportModalOpen(false);
      setImportText('');
      setImportResult(null);
    }, 2500);
  };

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
    <div className="space-y-6 animate-fade-in pb-16">
      
      {/* Admin Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center space-x-2 text-[#8B0000] font-bold text-xs uppercase tracking-wider font-serif">
            <Settings className="w-4 h-4 text-[#B89758]" />
            <span>16 RAJ BN NCC • OFFICIAL ADMINISTRATION PORTAL</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0C1E36] font-serif">Battalion Admin Control Panel</h1>
          <p className="text-xs text-slate-600">Cadet roster management, temporary regiment number assignment, unit settings & system audit trail.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportFullDatabaseBackup}
            className="px-4 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-2 shadow border border-[#B89758]"
          >
            <Database className="w-4 h-4 text-[#FFD700]" />
            <span>Full JSON Backup</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-xl border border-slate-200 text-xs shadow-xs">
        <button
          onClick={() => setActiveTab('CADET_MANAGEMENT')}
          className={`px-4 py-2.5 rounded-lg font-bold font-serif transition-all flex items-center space-x-2 min-h-[38px] ${
            activeTab === 'CADET_MANAGEMENT' 
              ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4 text-[#B89758]" />
          <span>Cadet Roster Management ({cadets.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('DASHBOARD')}
          className={`px-4 py-2.5 rounded-lg font-bold font-serif transition-all flex items-center space-x-2 min-h-[38px] ${
            activeTab === 'DASHBOARD' 
              ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Unit Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('SETTINGS')}
          className={`px-4 py-2.5 rounded-lg font-bold font-serif transition-all flex items-center space-x-2 min-h-[38px] ${
            activeTab === 'SETTINGS' 
              ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Unit Settings</span>
        </button>

        <button
          onClick={() => setActiveTab('AUDIT_LOGS')}
          className={`px-4 py-2.5 rounded-lg font-bold font-serif transition-all flex items-center space-x-2 min-h-[38px] ${
            activeTab === 'AUDIT_LOGS' 
              ? 'bg-[#0C1E36] text-[#FFD700] shadow border border-[#B89758]' 
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <History className="w-4 h-4" />
          <span>System Audit Trail ({auditLogs.length})</span>
        </button>
      </div>

      {/* TAB 1: CADET ROSTER MANAGEMENT (PRIMARY MODULE) */}
      {activeTab === 'CADET_MANAGEMENT' && (
        <div className="space-y-6">
          
          {/* Header Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
              <div className="text-[11px] text-slate-500 font-bold uppercase font-serif">Total Enrolled Cadets</div>
              <div className="text-2xl md:text-3xl font-bold text-[#0C1E36] font-serif">{totalCadetsCount}</div>
              <div className="text-[10px] text-slate-400">1st, 2nd & 3rd Year Batches</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
              <div className="text-[11px] text-slate-500 font-bold uppercase font-serif">1st Year Cadets</div>
              <div className="text-2xl md:text-3xl font-bold text-sky-700 font-serif">{year1Count}</div>
              <div className="text-[10px] text-slate-400">20 Temp Placeholder Regt Nos</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
              <div className="text-[11px] text-slate-500 font-bold uppercase font-serif">2nd Year Cadets</div>
              <div className="text-2xl md:text-3xl font-bold text-[#8B0000] font-serif">{year2Count}</div>
              <div className="text-[10px] text-slate-400">23 Verified Official Regt Nos</div>
            </div>

            <div className="bg-amber-50 p-4 rounded-xl border border-amber-300 shadow-xs space-y-1">
              <div className="text-[11px] text-amber-900 font-bold uppercase font-serif flex items-center space-x-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                <span>Temporary Regt Nos</span>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-amber-900 font-serif">{tempRegtCount}</div>
              <div className="text-[10px] text-amber-800 font-medium">Action Required: Needs Official No.</div>
            </div>
          </div>

          {/* Search, Filter & Action Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              {/* Search Box */}
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search by Cadet Name, Regt No, Rank or Division..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleOpenAddModal}
                  className="px-4 py-2 bg-[#8B0000] hover:bg-[#700000] text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow min-h-[38px] border border-[#B89758]"
                >
                  <Plus className="w-4 h-4 text-[#FFD700]" />
                  <span>+ Add Cadet</span>
                </button>

                <button
                  onClick={() => setIsImportModalOpen(true)}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow min-h-[38px]"
                >
                  <Upload className="w-3.5 h-3.5 text-[#FFD700]" />
                  <span>Import CSV</span>
                </button>

                <button
                  onClick={handleExportCadetsCSV}
                  className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-serif font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow min-h-[38px]"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-white" />
                  <span>Export CSV</span>
                </button>
              </div>

            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 text-xs">
              
              {/* Year Filter */}
              <div className="flex items-center space-x-1">
                <span className="text-slate-500 font-medium font-serif">Year:</span>
                <select
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-bold text-[#0C1E36] focus:outline-none"
                >
                  <option value="ALL">All Batches (1st, 2nd, 3rd)</option>
                  <option value="1st Year">1st Year Batch</option>
                  <option value="2nd Year">2nd Year Batch</option>
                  <option value="3rd Year">3rd Year Senior Batch</option>
                </select>
              </div>

              {/* Regt No Type Filter */}
              <div className="flex items-center space-x-1">
                <span className="text-slate-500 font-medium font-serif">Regt No Status:</span>
                <select
                  value={tempFilter}
                  onChange={(e) => setTempFilter(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-bold text-[#0C1E36] focus:outline-none"
                >
                  <option value="ALL">All Regiment Numbers</option>
                  <option value="TEMP_ONLY">⚠️ Temporary Only (TEMP-NCC)</option>
                  <option value="VERIFIED_ONLY">✓ Official Verified Only</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="flex items-center space-x-1">
                <span className="text-slate-500 font-medium font-serif">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-bold text-[#0C1E36] focus:outline-none"
                >
                  <option value="ALL">All Status</option>
                  <option value="Active">Active Cadets</option>
                  <option value="Discontinued">Discontinued / Graduated</option>
                </select>
              </div>

              <div className="ml-auto text-slate-500 text-[11px] font-mono">
                Showing {filteredCadets.length} of {cadets.length} Records
              </div>

            </div>
          </div>

          {/* Cadet Roster Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0C1E36] text-white font-serif uppercase text-[11px] tracking-wider border-b border-[#B89758]">
                  <tr>
                    <th className="py-3.5 px-4 text-center w-12">S.No.</th>
                    <th className="py-3.5 px-4">Cadet Name</th>
                    <th className="py-3.5 px-4">Regiment No.</th>
                    <th className="py-3.5 px-4">Year Batch</th>
                    <th className="py-3.5 px-4">Rank & Badge</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 px-4 text-center min-w-[140px]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium">
                  {filteredCadets.length > 0 ? (
                    filteredCadets.map((cadet, index) => {
                      const isTemp = cadet.isTemporaryRegimentNumber || cadet.regimentalNo.toUpperCase().startsWith('TEMP-NCC');
                      return (
                        <tr key={cadet.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4 text-center font-mono text-slate-500">{index + 1}</td>
                          
                          <td className="py-3 px-4">
                            <div className="font-bold text-[#0C1E36] text-xs font-serif flex items-center space-x-2">
                              <span>{cadet.fullName}</span>
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                                cadet.division === 'SW' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                              }`}>
                                {cadet.division || (cadet.regimentalNo.includes('SW') ? 'SW' : 'SD')}
                              </span>
                            </div>
                            {cadet.contactNo && <div className="text-[10px] text-slate-400 font-mono">{cadet.contactNo}</div>}
                          </td>

                          <td className="py-3 px-4">
                            {isTemp ? (
                              <div className="inline-flex items-center space-x-1.5 bg-amber-100 border border-amber-400 text-amber-900 px-2 py-0.5 rounded-md font-mono font-bold text-[11px]">
                                <AlertTriangle className="w-3 h-3 text-amber-700 flex-shrink-0" />
                                <span>{cadet.regimentalNo}</span>
                                <span className="bg-amber-600 text-white text-[9px] px-1.5 py-0.2 rounded font-sans font-extrabold uppercase">
                                  TEMPORARY
                                </span>
                              </div>
                            ) : (
                              <div className="font-mono text-[#0C1E36] font-bold text-xs flex items-center space-x-1">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                                <span>{cadet.regimentalNo}</span>
                              </div>
                            )}
                          </td>

                          <td className="py-3 px-4 font-serif">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                              cadet.currentYearLevel === '3rd Year'
                                ? 'bg-[#8B0000]/10 text-[#8B0000] border-[#8B0000]/30'
                                : cadet.currentYearLevel === '2nd Year'
                                  ? 'bg-[#0C1E36]/10 text-[#0C1E36] border-[#0C1E36]/30'
                                  : 'bg-slate-100 text-slate-800 border-slate-300'
                            }`}>
                              {cadet.currentYearLevel}
                            </span>
                          </td>

                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <CadetRankBadge rank={cadet.rank} className="w-8 h-8 rounded-lg text-[9px]" />
                              <span className="font-serif font-bold text-slate-800 text-xs">{cadet.rank}</span>
                            </div>
                          </td>

                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                              cadet.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                            }`}>
                              {cadet.status}
                            </span>
                          </td>

                          <td className="py-3 px-4 text-center">
                            <div className="flex items-center justify-center space-x-1.5">
                              
                              <button
                                onClick={() => { setViewingCadet(cadet); setIsViewModalOpen(true); }}
                                title="View Complete Cadet Profile"
                                className="p-1.5 text-slate-600 hover:text-[#0C1E36] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => handleOpenEditModal(cadet)}
                                title={isTemp ? "Replace Temporary Regt No / Edit Cadet" : "Edit Cadet Details"}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  isTemp 
                                    ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300' 
                                    : 'text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100'
                                }`}
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => { setDeletingCadet(cadet); setIsDeleteModalOpen(true); }}
                                title="Deactivate / Delete Cadet"
                                className="p-1.5 text-rose-700 hover:text-rose-900 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>

                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500 font-serif">
                        No cadet records match the current filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: UNIT OVERVIEW */}
      {activeTab === 'DASHBOARD' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase font-serif">Total Cadets</div>
              <div className="text-3xl font-bold text-[#0C1E36] font-mono">{cadets.length}</div>
              <div className="text-[10px] text-slate-500">1st, 2nd & 3rd Year Active Batches</div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase font-serif">Classes Session Records</div>
              <div className="text-3xl font-bold text-sky-800 font-mono">{classes.length}</div>
              <div className="text-[10px] text-slate-500">Drill, WT & Map Reading sessions</div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase font-serif">Audit Log Entries</div>
              <div className="text-3xl font-bold text-emerald-800 font-mono">{auditLogs.length}</div>
              <div className="text-[10px] text-slate-500 font-mono">System & Admin logs</div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <div className="text-xs text-slate-500 font-bold uppercase font-serif">Active Academic Session</div>
              <div className="text-xl font-bold text-slate-900 font-mono">2026–27</div>
              <div className="text-[10px] text-emerald-700 font-bold">Session Active</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UNIT SETTINGS */}
      {activeTab === 'SETTINGS' && (
        <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-xs shadow-sm">
          <h3 className="text-lg font-bold text-[#0C1E36] font-serif border-b border-slate-200 pb-3">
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
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Affiliated College Name:</label>
              <input
                type="text"
                required
                value={configForm.collegeName}
                onChange={(e) => setConfigForm({ ...configForm, collegeName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">ANO Incharge Name & Rank:</label>
              <input
                type="text"
                required
                value={configForm.anoName}
                onChange={(e) => setConfigForm({ ...configForm, anoName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Official Unit Contact Email:</label>
              <input
                type="email"
                required
                value={configForm.contactEmail}
                onChange={(e) => setConfigForm({ ...configForm, contactEmail: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-semibold mb-1">Institutional Motto (English / Hindi):</label>
              <input
                type="text"
                required
                value={configForm.motto}
                onChange={(e) => setConfigForm({ ...configForm, motto: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
              />
            </div>
          </div>

          {saveSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-lg text-xs font-semibold flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Unit settings updated successfully! Header and footer will dynamically adapt.</span>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl shadow flex items-center space-x-2 transition-colors border border-[#B89758]"
            >
              <Save className="w-4 h-4 text-[#FFD700]" />
              <span>Save Unit Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {activeTab === 'AUDIT_LOGS' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="text-lg font-bold text-[#0C1E36] font-serif border-b border-slate-200 pb-3 flex items-center space-x-2">
            <History className="w-5 h-5 text-[#8B0000]" />
            <span>Administrative Operation Audit Logs</span>
          </h3>

          <div className="space-y-2">
            {auditLogs.map(log => (
              <div key={log.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs flex justify-between items-start">
                <div>
                  <div className="font-bold text-[#0C1E36]">
                    <span className="text-[#8B0000] font-mono">[{log.action}]</span> {log.targetEntity} — Target ID: {log.targetId || 'N/A'}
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

      {/* MODAL 1: ADD / EDIT CADET MODAL */}
      {isCadetModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0C1E36]">
                  {editingCadet ? 'Edit Cadet Record & Regt No.' : 'Add New NCC Cadet Record'}
                </h3>
                <p className="text-xs text-slate-500">
                  {editingCadet ? 'Update cadet name, batch year, rank or replace temporary regiment number.' : 'Enter new cadet details to enroll into battalion roster.'}
                </p>
              </div>
              <button 
                onClick={() => setIsCadetModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-rose-50 border border-rose-300 text-rose-900 rounded-xl text-xs font-semibold flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-700 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSaveCadetSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-bold mb-1">Cadet Full Name <span className="text-rose-600">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SAMANDRA SINGH"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
                  />
                </div>

                {/* Regimental Number */}
                <div className="sm:col-span-2 space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="block text-slate-700 font-bold">
                      Regiment Number <span className="text-rose-600">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleGenerateTempNumber}
                      className="text-[10px] text-amber-800 font-bold hover:underline"
                    >
                      + Use TEMP-NCC-XXXX Placeholder
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. RJ2024SDIA6750186 or TEMP-NCC-0001"
                    value={formData.regimentalNo}
                    onChange={(e) => setFormData({ ...formData, regimentalNo: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-900 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
                  />
                  {formData.regimentalNo && formData.regimentalNo.toUpperCase().startsWith('TEMP-NCC') && (
                    <div className="text-[10px] text-amber-800 font-bold flex items-center space-x-1">
                      <AlertTriangle className="w-3 h-3 text-amber-600" />
                      <span>This record is marked as TEMPORARY until actual official regiment number is assigned.</span>
                    </div>
                  )}
                </div>

                {/* Batch / Year Level */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Current Year / Batch Level</label>
                  <select
                    value={formData.currentYearLevel}
                    onChange={(e) => setFormData({ ...formData, currentYearLevel: e.target.value as YearLevel })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-900 focus:outline-none"
                  >
                    <option value="1st Year">1st Year Batch</option>
                    <option value="2nd Year">2nd Year Batch</option>
                    <option value="3rd Year">3rd Year Senior Batch</option>
                  </select>
                </div>

                {/* Rank */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Cadet Rank</label>
                  <select
                    value={formData.rank}
                    onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-900 focus:outline-none"
                  >
                    <option value="Cadet">Cadet (CDT)</option>
                    <option value="L/Cpl">Lance Corporal (L/CPL)</option>
                    <option value="Cpl">Corporal (CPL)</option>
                    <option value="Sgt">Sergeant (SGT)</option>
                    <option value="CQMS">CQMS</option>
                    <option value="JUO">Junior Under Officer (JUO)</option>
                    <option value="SUO">Senior Under Officer (SUO)</option>
                  </select>
                </div>

                {/* Division */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">NCC Division</label>
                  <select
                    value={formData.division || 'SD'}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-900 focus:outline-none"
                  >
                    <option value="SD">SD (Senior Division - Male)</option>
                    <option value="SW">SW (Senior Wing - Female)</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as CadetStatus })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-900 focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Discontinued">Discontinued</option>
                  </select>
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Contact Mobile (Optional)</label>
                  <input
                    type="text"
                    placeholder="+91-98290XXXXX"
                    value={formData.contactNo || ''}
                    onChange={(e) => setFormData({ ...formData, contactNo: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-900 focus:bg-white"
                  />
                </div>

                {/* Blood Group */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Blood Group</label>
                  <select
                    value={formData.bloodGroup || 'B+'}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold text-slate-900"
                  >
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="O+">O+</option>
                    <option value="AB+">AB+</option>
                    <option value="A-">A-</option>
                    <option value="B-">B-</option>
                    <option value="O-">O-</option>
                  </select>
                </div>

              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsCadetModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-serif font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0C1E36] hover:bg-slate-900 text-white font-serif font-bold text-xs rounded-xl border border-[#B89758] shadow flex items-center space-x-1.5"
                >
                  <Save className="w-4 h-4 text-[#FFD700]" />
                  <span>{editingCadet ? 'Save Cadet Changes' : 'Create Cadet Record'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: DELETE / DEACTIVATE CONFIRMATION MODAL */}
      {isDeleteModalOpen && deletingCadet && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-lg font-bold font-serif text-slate-900">
                Confirm Destructive Cadet Operation
              </h3>
              <p className="text-slate-600 font-sans leading-relaxed">
                Are you sure you want to delete or deactivate cadet record for <strong className="text-slate-900">{deletingCadet.fullName}</strong> ({deletingCadet.regimentalNo})?
              </p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-[11px] text-slate-600 font-mono">
              <div>Regt No: {deletingCadet.regimentalNo}</div>
              <div>Batch Year: {deletingCadet.currentYearLevel}</div>
              <div>Rank: {deletingCadet.rank}</div>
            </div>

            <div className="pt-2 flex justify-center space-x-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-serif font-bold text-xs rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white font-serif font-bold text-xs rounded-xl shadow border border-rose-900"
              >
                Permanently Delete Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: VIEW CADET PROFILE MODAL */}
      {isViewModalOpen && viewingCadet && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-200 text-xs relative">
            
            <button 
              onClick={() => setIsViewModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-4">
              <CadetRankBadge rank={viewingCadet.rank} className="w-14 h-14 rounded-2xl text-base" />
              <div>
                <h3 className="text-xl font-bold font-serif text-[#0C1E36]">{viewingCadet.fullName}</h3>
                <div className="text-xs text-slate-500 font-mono font-bold mt-0.5">{viewingCadet.regimentalNo}</div>
                <div className="inline-block px-2 py-0.5 bg-slate-100 text-[#0C1E36] font-serif font-bold rounded text-[10px] mt-1 border border-slate-300">
                  {viewingCadet.currentYearLevel} • {viewingCadet.rank}
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-3">
              <div className="grid grid-cols-2 gap-2 font-sans">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 font-bold uppercase font-serif">Division</div>
                  <div className="font-bold text-[#0C1E36]">{viewingCadet.division || (viewingCadet.regimentalNo.includes('SW') ? 'SW' : 'SD')}</div>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 font-bold uppercase font-serif">Company</div>
                  <div className="font-bold text-[#0C1E36]">{viewingCadet.company}</div>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 font-bold uppercase font-serif">Blood Group</div>
                  <div className="font-bold text-[#0C1E36]">{viewingCadet.bloodGroup}</div>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <div className="text-[10px] text-slate-400 font-bold uppercase font-serif">Enrolment Status</div>
                  <div className="font-bold text-emerald-700">{viewingCadet.status}</div>
                </div>
              </div>

              {viewingCadet.contactNo && (
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-mono">
                  <div className="text-[10px] text-slate-400 font-bold uppercase font-serif">Mobile Contact</div>
                  <div className="font-bold text-slate-800">{viewingCadet.contactNo}</div>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="px-4 py-2 bg-[#0C1E36] text-white font-serif font-bold text-xs rounded-xl"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 4: CSV / EXCEL IMPORT MODAL */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-xs">
            
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-bold font-serif text-[#0C1E36]">Import Multiple Cadets via CSV</h3>
                <p className="text-xs text-slate-500">Paste CSV lines formatted as: <code>Name, RegtNo, Year, Rank</code></p>
              </div>
              <button 
                onClick={() => setIsImportModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {importResult && (
              <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl font-bold flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Import Complete! Added: {importResult.added} new records | Skipped (Duplicates): {importResult.skipped}.</span>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-slate-700 font-bold">Paste CSV Content:</label>
              <textarea
                rows={6}
                placeholder={`SAMANDRA SINGH, RJ2024SDIA6750186, 2nd Year, Cadet\nVINITA TAK, RJ2024SWIA6750193, 2nd Year, Cadet\nYAGNESH UPADHYAY, TEMP-NCC-0001, 1st Year, Cadet`}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C1E36]"
              />
            </div>

            <div className="pt-2 flex justify-end space-x-2">
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 font-serif font-bold text-xs rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={handleProcessCSVImport}
                className="px-5 py-2.5 bg-[#0C1E36] text-white font-serif font-bold text-xs rounded-xl shadow border border-[#B89758] flex items-center space-x-1.5"
              >
                <Upload className="w-4 h-4 text-[#FFD700]" />
                <span>Process CSV Import</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
