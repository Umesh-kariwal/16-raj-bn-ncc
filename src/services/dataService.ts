import { ApiService } from './apiService';
import { storageAdapter } from './storageAdapter';
import { Cadet, ClassSession, AttendanceRecord, AttendanceAuditLog, Camp, EventItem, Announcement, MediaItem, Album, AlumniRecord, Achievement, DocumentRecord, SchoolUnitConfig } from '../types';

export class DataService {
  private static isServerAvailable = false;

  public static setServerAvailable(available: boolean) {
    this.isServerAvailable = available;
  }

  // --- CADETS ---
  public static async getCadets(yearLevel?: string, search?: string): Promise<Cadet[]> {
    try {
      if (this.isServerAvailable) {
        return await ApiService.fetchCadets(yearLevel, search);
      }
    } catch (e) {
      console.warn('API error, falling back to local store for cadets');
    }
    const all = storageAdapter.getCadets();
    return all.filter(c => {
      const matchYear = !yearLevel || yearLevel === 'ALL' || c.currentYearLevel === yearLevel;
      const matchSearch = !search || c.fullName.toLowerCase().includes(search.toLowerCase()) || c.regimentalNo.toLowerCase().includes(search.toLowerCase());
      return matchYear && matchSearch;
    });
  }

  public static async saveCadet(cadet: Cadet): Promise<void> {
    try {
      if (this.isServerAvailable) {
        await ApiService.createCadet(cadet);
      }
    } catch (e) {
      console.warn('API error, saving cadet locally');
    }
    storageAdapter.saveCadet(cadet);
  }

  public static async promoteCadets(cadetIds: string[], targetYear: '2nd Year' | '3rd Year' | 'Alumni'): Promise<void> {
    try {
      if (this.isServerAvailable) {
        await ApiService.promoteCadets(cadetIds, targetYear);
      }
    } catch (e) {
      console.warn('API error, promoting cadets locally');
    }
    storageAdapter.promoteCadets(cadetIds, targetYear);
  }

  // --- CLASSES ---
  public static async getClasses(): Promise<ClassSession[]> {
    try {
      if (this.isServerAvailable) {
        return await ApiService.fetchClasses();
      }
    } catch (e) {
      console.warn('API error, falling back to local classes');
    }
    return storageAdapter.getClasses();
  }

  public static async addClass(classSession: ClassSession): Promise<void> {
    try {
      if (this.isServerAvailable) {
        await ApiService.createClass(classSession);
      }
    } catch (e) {
      console.warn('API error, adding class locally');
    }
    storageAdapter.addClass(classSession);
  }

  // --- ATTENDANCE ---
  public static async getAttendanceRecords(classId?: string): Promise<AttendanceRecord[]> {
    if (classId) {
      try {
        if (this.isServerAvailable) {
          return await ApiService.fetchAttendance(classId);
        }
      } catch (e) {
        console.warn('API error, falling back to local attendance');
      }
    }
    return storageAdapter.getAttendanceRecords(classId);
  }

  public static async submitAttendance(
    classId: string, 
    records: { cadetId: string; status: 'PRESENT' | 'ABSENT' | 'LEAVE' }[],
    editorName: string,
    isOffline: boolean = false
  ): Promise<void> {
    const clientOpId = `op-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    try {
      if (this.isServerAvailable && !isOffline) {
        await ApiService.submitAttendance(classId, records, clientOpId);
      }
    } catch (e) {
      console.warn('API submit failed, queuing attendance locally with PENDING sync status');
    }
    storageAdapter.saveAttendance(classId, records, editorName, isOffline);
  }

  public static async editAttendanceWithAudit(
    attendanceRecordId: string,
    newStatus: 'PRESENT' | 'ABSENT' | 'LEAVE',
    editedByUserId: string,
    editedByName: string,
    reason: string
  ): Promise<void> {
    try {
      if (this.isServerAvailable) {
        await ApiService.editAttendance(attendanceRecordId, newStatus, reason);
      }
    } catch (e) {
      console.warn('API edit error, executing audited edit locally');
    }
    storageAdapter.editAttendanceWithAudit(attendanceRecordId, newStatus, editedByUserId, editedByName, reason);
  }

  public static async verifyQR(classId: string, qrSessionCode: string): Promise<any> {
    if (this.isServerAvailable) {
      return await ApiService.verifyQR(classId, qrSessionCode);
    }
    // Local verification fallback
    const classes = storageAdapter.getClasses();
    const cls = classes.find(c => c.id === classId);
    if (!cls || cls.qrSessionCode !== qrSessionCode) {
      throw new Error('Invalid QR session token.');
    }
    return { message: 'Local QR Attendance Verified.' };
  }
}
