import { 
  Cadet, 
  ClassSession, 
  AttendanceRecord, 
  AttendanceAuditLog, 
  Camp, 
  EventItem, 
  Announcement, 
  MediaItem, 
  Album, 
  AlumniRecord, 
  Achievement, 
  DocumentRecord, 
  SchoolUnitConfig, 
  AcademicSession, 
  SystemAuditLog 
} from '../types';

import { 
  INITIAL_UNIT_CONFIG, 
  INITIAL_ACADEMIC_SESSIONS, 
  INITIAL_CADETS, 
  INITIAL_CLASSES, 
  INITIAL_ATTENDANCE, 
  INITIAL_CAMPS, 
  INITIAL_EVENTS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_ALBUMS, 
  INITIAL_MEDIA, 
  INITIAL_ALUMNI, 
  INITIAL_ACHIEVEMENTS, 
  INITIAL_DOCUMENTS 
} from '../data/seedData';

const STORAGE_KEYS = {
  UNIT_CONFIG: '16raj_unit_config',
  ACADEMIC_SESSIONS: '16raj_academic_sessions',
  CADETS: '16raj_cadets',
  CLASSES: '16raj_classes',
  ATTENDANCE: '16raj_attendance',
  ATTENDANCE_AUDIT: '16raj_attendance_audit',
  CAMPS: '16raj_camps',
  EVENTS: '16raj_events',
  ANNOUNCEMENTS: '16raj_announcements',
  ALBUMS: '16raj_albums',
  MEDIA: '16raj_media',
  ALUMNI: '16raj_alumni',
  ACHIEVEMENTS: '16raj_achievements',
  DOCUMENTS: '16raj_documents',
  SYSTEM_AUDIT: '16raj_system_audit'
};

class StorageAdapter {
  private get<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      if (!data || data === 'null' || data === 'undefined') return defaultValue;
      const parsed = JSON.parse(data);
      return parsed !== null && parsed !== undefined ? parsed : defaultValue;
    } catch (e) {
      console.error(`Storage read error for ${key}:`, e);
      return defaultValue;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Storage write error for ${key}:`, e);
    }
  }

  constructor() {
    this.initializeDefaults();
  }

  public initializeDefaults(): void {
    // Check and purge stale/legacy mock photo cache or generic cadet names
    const rawMedia = localStorage.getItem(STORAGE_KEYS.MEDIA);
    if (rawMedia && (rawMedia.includes('1541872703') || rawMedia.includes('1579912437766') || rawMedia.includes('1579684385127'))) {
      localStorage.removeItem(STORAGE_KEYS.MEDIA);
      localStorage.removeItem(STORAGE_KEYS.ALBUMS);
      localStorage.removeItem(STORAGE_KEYS.CAMPS);
    }
    const rawCadets = localStorage.getItem(STORAGE_KEYS.CADETS);
    if (rawCadets && (!rawCadets.includes('SAMANDRA SINGH') || !rawCadets.includes('TEMP-NCC-0001'))) {
      localStorage.removeItem(STORAGE_KEYS.CADETS);
    }
    const rawCamps = localStorage.getItem(STORAGE_KEYS.CAMPS);
    if (!rawCamps || !rawCamps.includes('YEP') || !rawCamps.includes('ATC')) {
      localStorage.removeItem(STORAGE_KEYS.CAMPS);
    }

    if (!localStorage.getItem(STORAGE_KEYS.UNIT_CONFIG)) {
      this.set(STORAGE_KEYS.UNIT_CONFIG, INITIAL_UNIT_CONFIG);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACADEMIC_SESSIONS)) {
      this.set(STORAGE_KEYS.ACADEMIC_SESSIONS, INITIAL_ACADEMIC_SESSIONS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CADETS)) {
      this.set(STORAGE_KEYS.CADETS, INITIAL_CADETS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CLASSES)) {
      this.set(STORAGE_KEYS.CLASSES, INITIAL_CLASSES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ATTENDANCE)) {
      this.set(STORAGE_KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ATTENDANCE_AUDIT)) {
      this.set(STORAGE_KEYS.ATTENDANCE_AUDIT, []);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CAMPS)) {
      this.set(STORAGE_KEYS.CAMPS, INITIAL_CAMPS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
      this.set(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
      this.set(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ALBUMS)) {
      this.set(STORAGE_KEYS.ALBUMS, INITIAL_ALBUMS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.MEDIA)) {
      this.set(STORAGE_KEYS.MEDIA, INITIAL_MEDIA);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ALUMNI)) {
      this.set(STORAGE_KEYS.ALUMNI, INITIAL_ALUMNI);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS)) {
      this.set(STORAGE_KEYS.ACHIEVEMENTS, INITIAL_ACHIEVEMENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.DOCUMENTS)) {
      this.set(STORAGE_KEYS.DOCUMENTS, INITIAL_DOCUMENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SYSTEM_AUDIT)) {
      this.set(STORAGE_KEYS.SYSTEM_AUDIT, []);
    }
  }

  // --- UNIT CONFIG ---
  public getUnitConfig(): SchoolUnitConfig {
    return this.get(STORAGE_KEYS.UNIT_CONFIG, INITIAL_UNIT_CONFIG);
  }
  public saveUnitConfig(config: SchoolUnitConfig): void {
    this.set(STORAGE_KEYS.UNIT_CONFIG, config);
    this.logSystemAction('System Admin', 'UPDATE_CONFIG', 'SchoolUnitConfig', config.id, { config });
  }

  // --- ACADEMIC SESSIONS ---
  public getAcademicSessions(): AcademicSession[] {
    return this.get(STORAGE_KEYS.ACADEMIC_SESSIONS, INITIAL_ACADEMIC_SESSIONS);
  }
  public addAcademicSession(session: AcademicSession): void {
    const list = this.getAcademicSessions();
    list.unshift(session);
    this.set(STORAGE_KEYS.ACADEMIC_SESSIONS, list);
  }

  // --- CADETS ---
  public getCadets(): Cadet[] {
    return this.get(STORAGE_KEYS.CADETS, INITIAL_CADETS);
  }

  public saveCadet(cadet: Cadet): void {
    const cadets = this.getCadets();
    const index = cadets.findIndex(c => c.id === cadet.id);
    const now = new Date().toISOString();
    
    // Auto detect if regiment number is temporary
    const isTemp = cadet.regimentalNo.toUpperCase().startsWith('TEMP-NCC');
    const updatedCadet: Cadet = {
      ...cadet,
      isTemporaryRegimentNumber: isTemp,
      updatedAt: now
    };

    if (index >= 0) {
      cadets[index] = updatedCadet;
    } else {
      updatedCadet.createdAt = updatedCadet.createdAt || now;
      cadets.unshift(updatedCadet);
    }
    this.set(STORAGE_KEYS.CADETS, cadets);
    this.logSystemAction('System Admin', index >= 0 ? 'UPDATE_CADET' : 'CREATE_CADET', 'Cadet', cadet.id, { 
      fullName: cadet.fullName, 
      regimentalNo: cadet.regimentalNo,
      isTemporary: isTemp
    });
  }

  public updateCadet(cadetId: string, updates: Partial<Cadet>): Cadet | null {
    const cadets = this.getCadets();
    const index = cadets.findIndex(c => c.id === cadetId);
    if (index === -1) return null;

    const existing = cadets[index];
    const now = new Date().toISOString();

    const regNo = updates.regimentalNo !== undefined ? updates.regimentalNo : existing.regimentalNo;
    const isTemp = regNo.toUpperCase().startsWith('TEMP-NCC');

    const updated: Cadet = {
      ...existing,
      ...updates,
      regimentalNo: regNo,
      isTemporaryRegimentNumber: isTemp,
      updatedAt: now
    };

    cadets[index] = updated;
    this.set(STORAGE_KEYS.CADETS, cadets);
    
    this.logSystemAction('System Admin', 'UPDATE_CADET', 'Cadet', cadetId, { 
      previousRegNo: existing.regimentalNo, 
      newRegNo: regNo,
      wasTemporary: existing.isTemporaryRegimentNumber,
      isNowTemporary: isTemp
    });

    return updated;
  }

  public deleteCadet(cadetId: string): void {
    const cadets = this.getCadets();
    const target = cadets.find(c => c.id === cadetId);
    const filtered = cadets.filter(c => c.id !== cadetId);
    this.set(STORAGE_KEYS.CADETS, filtered);
    if (target) {
      this.logSystemAction('System Admin', 'DELETE_CADET', 'Cadet', cadetId, { 
        fullName: target.fullName, 
        regimentalNo: target.regimentalNo 
      });
    }
  }

  public importCadets(rawImportList: Partial<Cadet>[]): { added: number, skipped: number } {
    const cadets = this.getCadets();
    let added = 0;
    let skipped = 0;
    const now = new Date().toISOString();

    rawImportList.forEach((item, index) => {
      if (!item.fullName || !item.fullName.trim()) {
        skipped++;
        return;
      }

      const cleanName = item.fullName.trim();
      const regNo = item.regimentalNo ? item.regimentalNo.trim() : `TEMP-NCC-${(cadets.length + added + 1).toString().padStart(4, '0')}`;
      const isTemp = regNo.toUpperCase().startsWith('TEMP-NCC');

      // Check for existing duplicate regimentalNo or exact normalized name
      const duplicateReg = cadets.find(c => c.regimentalNo.toUpperCase() === regNo.toUpperCase());
      const duplicateName = cadets.find(c => c.fullName.toUpperCase() === cleanName.toUpperCase() && c.currentYearLevel === (item.currentYearLevel || '1st Year'));

      if (duplicateReg || duplicateName) {
        skipped++;
        return;
      }

      const newCadet: Cadet = {
        id: `cdt-imp-${Date.now()}-${index}`,
        fullName: cleanName,
        regimentalNo: regNo,
        rank: item.rank || 'Cadet',
        company: item.company || 'A Coy',
        bloodGroup: item.bloodGroup || 'B+',
        joiningYear: item.joiningYear || 2026,
        currentYearLevel: item.currentYearLevel || '1st Year',
        status: item.status || 'Active',
        division: item.division || (regNo.includes('SW') ? 'SW' : 'SD'),
        isTemporaryRegimentNumber: isTemp,
        contactNo: item.contactNo || '',
        email: item.email || '',
        createdAt: now,
        updatedAt: now
      };

      cadets.unshift(newCadet);
      added++;
    });

    if (added > 0) {
      this.set(STORAGE_KEYS.CADETS, cadets);
      this.logSystemAction('System Admin', 'IMPORT_CADETS', 'Cadet', `count:${added}`, { added, skipped });
    }

    return { added, skipped };
  }

  public promoteCadets(cadetIds: string[], targetYear: '2nd Year' | '3rd Year' | 'Alumni'): void {
    const cadets = this.getCadets();
    const updated = cadets.map(c => {
      if (cadetIds.includes(c.id)) {
        if (targetYear === 'Alumni') {
          return { ...c, currentYearLevel: targetYear, status: 'Graduated' as const };
        }
        return { ...c, currentYearLevel: targetYear };
      }
      return c;
    });
    this.set(STORAGE_KEYS.CADETS, updated);
    this.logSystemAction('System Admin', 'PROMOTE_CADETS', 'Cadet', targetYear, { cadetIds, targetYear });
  }

  // --- CLASSES ---
  public getClasses(): ClassSession[] {
    return this.get(STORAGE_KEYS.CLASSES, INITIAL_CLASSES);
  }
  public addClass(classSession: ClassSession): void {
    const classes = this.getClasses();
    classes.unshift(classSession);
    this.set(STORAGE_KEYS.CLASSES, classes);
    this.logSystemAction(classSession.instructorName, 'CREATE_CLASS', 'ClassSession', classSession.id, { topic: classSession.topic });
  }

  // --- ATTENDANCE & AUDIT TRAIL ---
  public getAttendanceRecords(classId?: string): AttendanceRecord[] {
    const records = this.get(STORAGE_KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
    return classId ? records.filter(r => r.classId === classId) : records;
  }

  public saveAttendance(
    classId: string, 
    records: { cadetId: string; status: 'PRESENT' | 'ABSENT' | 'LEAVE' }[],
    editorName: string,
    isOffline: boolean = false
  ): void {
    const allRecords = this.getAttendanceRecords();
    const classes = this.getClasses();
    const classIdx = classes.findIndex(c => c.id === classId);

    let present = 0;
    let absent = 0;
    let leave = 0;

    const updatedRecords = [...allRecords];

    records.forEach(rec => {
      if (rec.status === 'PRESENT') present++;
      if (rec.status === 'ABSENT') absent++;
      if (rec.status === 'LEAVE') leave++;

      const existingIndex = updatedRecords.findIndex(r => r.classId === classId && r.cadetId === rec.cadetId);
      const now = new Date().toISOString();
      const syncStatus = isOffline ? 'PENDING' : 'SYNCED';

      if (existingIndex >= 0) {
        updatedRecords[existingIndex] = {
          ...updatedRecords[existingIndex],
          status: rec.status,
          markedAt: now,
          syncStatus
        };
      } else {
        updatedRecords.push({
          id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          classId,
          cadetId: rec.cadetId,
          status: rec.status,
          markedAt: now,
          syncStatus
        });
      }
    });

    this.set(STORAGE_KEYS.ATTENDANCE, updatedRecords);

    // Update class statistics
    if (classIdx >= 0) {
      classes[classIdx].totalEnrolled = records.length;
      classes[classIdx].presentCount = present;
      classes[classIdx].absentCount = absent;
      classes[classIdx].leaveCount = leave;
      this.set(STORAGE_KEYS.CLASSES, classes);
    }
  }

  public editAttendanceWithAudit(
    attendanceRecordId: string,
    newStatus: 'PRESENT' | 'ABSENT' | 'LEAVE',
    editedByUserId: string,
    editedByName: string,
    reason: string
  ): void {
    const records = this.getAttendanceRecords();
    const index = records.findIndex(r => r.id === attendanceRecordId);
    if (index === -1) return;

    const oldRecord = records[index];
    const previousStatus = oldRecord.status;

    // Update record
    records[index] = { ...oldRecord, status: newStatus, markedAt: new Date().toISOString() };
    this.set(STORAGE_KEYS.ATTENDANCE, records);

    // Fetch Cadet details for audit log
    const cadets = this.getCadets();
    const cadet = cadets.find(c => c.id === oldRecord.cadetId);

    // Create Audit Log (Requirement 16)
    const auditLogs = this.getAttendanceAuditLogs();
    const newAuditLog: AttendanceAuditLog = {
      id: `audit-${Date.now()}`,
      attendanceRecordId,
      classId: oldRecord.classId,
      cadetId: oldRecord.cadetId,
      cadetName: cadet?.fullName || 'Cadet',
      regimentalNo: cadet?.regimentalNo || 'N/A',
      previousStatus,
      newStatus,
      editedByUserId,
      editedByName,
      reason,
      timestamp: new Date().toISOString()
    };
    auditLogs.unshift(newAuditLog);
    this.set(STORAGE_KEYS.ATTENDANCE_AUDIT, auditLogs);

    // Update Class Totals
    const classId = oldRecord.classId;
    const classRecords = records.filter(r => r.classId === classId);
    const classes = this.getClasses();
    const classIdx = classes.findIndex(c => c.id === classId);
    if (classIdx >= 0) {
      classes[classIdx].presentCount = classRecords.filter(r => r.status === 'PRESENT').length;
      classes[classIdx].absentCount = classRecords.filter(r => r.status === 'ABSENT').length;
      classes[classIdx].leaveCount = classRecords.filter(r => r.status === 'LEAVE').length;
      this.set(STORAGE_KEYS.CLASSES, classes);
    }

    this.logSystemAction(editedByName, 'EDIT_ATTENDANCE', 'AttendanceRecord', attendanceRecordId, { previousStatus, newStatus, reason });
  }

  public getAttendanceAuditLogs(classId?: string): AttendanceAuditLog[] {
    const logs = this.get(STORAGE_KEYS.ATTENDANCE_AUDIT, []);
    return classId ? logs.filter(l => l.classId === classId) : logs;
  }

  // --- CAMPS ---
  public getCamps(): Camp[] {
    return this.get(STORAGE_KEYS.CAMPS, INITIAL_CAMPS);
  }
  public saveCamp(camp: Camp): void {
    const camps = this.getCamps();
    const idx = camps.findIndex(c => c.id === camp.id);
    if (idx >= 0) camps[idx] = camp;
    else camps.unshift(camp);
    this.set(STORAGE_KEYS.CAMPS, camps);
    this.logSystemAction('ANO/Admin', 'SAVE_CAMP', 'Camp', camp.id, { name: camp.campName });
  }

  // --- EVENTS ---
  public getEvents(): EventItem[] {
    return this.get(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
  }
  public saveEvent(evt: EventItem): void {
    const events = this.getEvents();
    const idx = events.findIndex(e => e.id === evt.id);
    if (idx >= 0) events[idx] = evt;
    else events.unshift(evt);
    this.set(STORAGE_KEYS.EVENTS, events);
  }

  // --- ANNOUNCEMENTS ---
  public getAnnouncements(): Announcement[] {
    return this.get(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS);
  }
  public saveAnnouncement(anc: Announcement): void {
    const announcements = this.getAnnouncements();
    const idx = announcements.findIndex(a => a.id === anc.id);
    if (idx >= 0) announcements[idx] = anc;
    else announcements.unshift(anc);
    this.set(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
  }

  // --- MEDIA & ALBUMS ---
  public getAlbums(): Album[] {
    return this.get(STORAGE_KEYS.ALBUMS, INITIAL_ALBUMS);
  }
  public getMedia(): MediaItem[] {
    return this.get(STORAGE_KEYS.MEDIA, INITIAL_MEDIA);
  }
  public saveMedia(item: MediaItem): void {
    const media = this.getMedia();
    media.unshift(item);
    this.set(STORAGE_KEYS.MEDIA, media);
  }

  // --- ALUMNI ---
  public getAlumni(): AlumniRecord[] {
    return this.get(STORAGE_KEYS.ALUMNI, INITIAL_ALUMNI);
  }

  // --- ACHIEVEMENTS ---
  public getAchievements(): Achievement[] {
    return this.get(STORAGE_KEYS.ACHIEVEMENTS, INITIAL_ACHIEVEMENTS);
  }

  // --- DOCUMENTS ---
  public getDocuments(): DocumentRecord[] {
    return this.get(STORAGE_KEYS.DOCUMENTS, INITIAL_DOCUMENTS);
  }

  // --- SYSTEM AUDIT LOGGING ---
  public getSystemAuditLogs(): SystemAuditLog[] {
    return this.get(STORAGE_KEYS.SYSTEM_AUDIT, []);
  }

  private logSystemAction(
    userEmail: string, 
    action: string, 
    targetEntity: string, 
    targetId?: string, 
    details?: Record<string, any>
  ): void {
    const logs = this.getSystemAuditLogs();
    logs.unshift({
      id: `sys-log-${Date.now()}`,
      userEmail,
      action,
      targetEntity,
      targetId,
      timestamp: new Date().toISOString(),
      details
    });
    this.set(STORAGE_KEYS.SYSTEM_AUDIT, logs);
  }
}

export const storageAdapter = new StorageAdapter();
