// =============================================================================
// 16 RAJ BN NCC - DOMAIN DATA TYPES & INTERFACES
// =============================================================================

export type UserRole = 'PUBLIC' | 'CADET' | 'INSTRUCTOR' | 'ADMIN';

export type YearLevel = '1st Year' | '2nd Year' | '3rd Year' | 'Alumni';

export type CadetStatus = 'Active' | 'Graduated' | 'Discontinued';

export type TrainingType = 
  | 'Drill' 
  | 'Theory' 
  | 'Weapon Training' 
  | 'Map Reading' 
  | 'Field Craft' 
  | 'Firing' 
  | 'Physical' 
  | 'General Training';

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LEAVE';

export type SyncStatus = 'SYNCED' | 'PENDING' | 'FAILED';

export type CampCategory = 
  | 'CATC' 
  | 'ATC'
  | 'NIC' 
  | 'RDC' 
  | 'TSC' 
  | 'YEP'
  | 'Army Attachment' 
  | 'Trekking' 
  | 'Shooting' 
  | 'Combined Annual Training' 
  | 'Other';

export type EventCategory = 
  | 'NCC Day' 
  | 'Independence Day' 
  | 'Republic Day' 
  | 'Social Service' 
  | 'Tree Plantation' 
  | 'Blood Donation' 
  | 'Other';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  cadetId?: string;
  name: string;
  token?: string;
}

export interface SchoolUnitConfig {
  id: string;
  unitName: string;
  collegeName: string;
  anoName: string;
  logoUrl?: string;
  motto: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export interface AcademicSession {
  id: string;
  yearLabel: string; // e.g. "2026-27"
  isActive: boolean;
  startDate: string;
  endDate: string;
}

export interface Cadet {
  id: string;
  fullName: string;
  regimentalNo: string;
  rank: 'SUO' | 'JUO' | 'CQMS' | 'Sgt' | 'Cpl' | 'L/Cpl' | 'Cadet' | string;
  company: string;
  bloodGroup: string;
  joiningYear: number;
  currentYearLevel: YearLevel;
  status: CadetStatus;
  profilePhotoUrl?: string;
  contactNo?: string;
  email?: string;
  campsAttendedCount?: number;
  overallAttendancePercentage?: number;
  
  // Extended Cadet Management Fields
  isTemporaryRegimentNumber?: boolean;
  division?: 'SD' | 'SW' | 'JD' | 'JW' | string;
  fatherName?: string;
  dateOfEnrollment?: string;
  dateOfBirth?: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClassSession {
  id: string;
  academicSessionId: string;
  yearLevel: YearLevel;
  trainingType: TrainingType;
  topic: string;
  instructorName: string;
  location: string;
  classDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  durationHours: number;
  totalEnrolled: number;
  presentCount: number;
  absentCount: number;
  leaveCount: number;
  qrSessionCode?: string;
  qrExpiresAt?: string;
  createdBy?: string;
  createdAt?: string;
}

export interface AttendanceRecord {
  id: string;
  classId: string;
  cadetId: string;
  status: AttendanceStatus;
  markedAt: string;
  syncStatus: SyncStatus;
  remarks?: string;
}

export interface AttendanceAuditLog {
  id: string;
  attendanceRecordId: string;
  classId: string;
  cadetId: string;
  cadetName: string;
  regimentalNo: string;
  previousStatus: AttendanceStatus;
  newStatus: AttendanceStatus;
  editedByUserId: string;
  editedByName: string;
  reason: string;
  timestamp: string;
}

export interface Camp {
  id: string;
  campName: string;
  category: CampCategory;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  anoIncharge: string;
  achievements?: string;
  participatingCadetIds?: string[];
  documentsUrl?: string;
  campLevel?: string;
  syllabus?: string[];
  benefits?: string[];
  dailySchedule?: string;
  imageUrl?: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  eventDate: string;
  location: string;
  description: string;
  coverImageUrl?: string;
  participantsCount?: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: 'HIGH' | 'NORMAL' | 'LOW';
  publishDate: string;
  expiryDate?: string;
  targetRole: 'ALL' | 'CADET' | 'INSTRUCTOR';
  attachmentUrl?: string;
  isActive: boolean;
  createdBy: string;
}

export interface MediaItem {
  id: string;
  albumId?: string;
  title: string;
  mediaType: 'IMAGE' | 'VIDEO';
  url: string;
  cloudinaryPublicId?: string;
  thumbnailUrl?: string;
  caption?: string;
  tags?: string;
  isPublic: boolean;
  photographer?: string;
  uploadedAt: string;
}

export interface Album {
  id: string;
  title: string;
  category: string;
  description?: string;
  coverImageUrl?: string;
  isPublic: boolean;
}

export interface AlumniRecord {
  id: string;
  cadetId?: string;
  fullName: string;
  batchSession: string; // e.g. "2023-26"
  rank: string;
  majorAchievements: string;
  currentProfession: string;
  photographUrl?: string;
  memories?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Cadet' | 'Camp' | 'Sports' | 'Shooting' | 'Institutional';
  achievementDate: string;
  description: string;
  cadetName?: string;
  certificateUrl?: string;
  imageUrl?: string;
}

export interface DocumentRecord {
  id: string;
  title: string;
  category: 'Circular' | 'Notice' | 'Form' | 'Training Material' | 'Attendance Register' | 'Certificate';
  documentUrl: string;
  fileSize: string;
  accessRole: UserRole;
  uploadedBy: string;
  createdAt: string;
}

export interface SystemAuditLog {
  id: string;
  userId?: string;
  userEmail: string;
  action: string;
  targetEntity: string;
  targetId?: string;
  timestamp: string;
  details?: Record<string, any>;
}
