import { 
  SchoolUnitConfig, 
  AcademicSession, 
  Cadet, 
  ClassSession, 
  AttendanceRecord, 
  Camp, 
  EventItem, 
  Announcement, 
  MediaItem, 
  Album, 
  AlumniRecord, 
  Achievement, 
  DocumentRecord, 
  User 
} from '../types';

export const INITIAL_UNIT_CONFIG: SchoolUnitConfig = {
  id: 'unit-config-1',
  unitName: '16 Raj BN NCC',
  collegeName: 'Government Engineering College, Barmer [Configurable]',
  anoName: 'Capt. Institutional ANO [Configurable]',
  motto: 'Unity and Discipline (एकता और अनुशासन)',
  contactEmail: 'gecbarmer.ncc@gmail.com',
  contactPhone: '+91-2982-XXXXXX',
  address: 'Barmer, Rajasthan, India',
  logoUrl: 'https://images.unsplash.com/photo-1579912437766-798725895782?auto=format&fit=crop&w=400&q=80' // Placeholder institutional crest
};

export const INITIAL_ACADEMIC_SESSIONS: AcademicSession[] = [
  { id: 'session-2026-27', yearLabel: '2026-27', isActive: true, startDate: '2026-07-01', endDate: '2027-06-30' },
  { id: 'session-2025-26', yearLabel: '2025-26', isActive: false, startDate: '2025-07-01', endDate: '2026-06-30' },
  { id: 'session-2024-25', yearLabel: '2024-25', isActive: false, startDate: '2024-07-01', endDate: '2025-06-30' }
];

export const INITIAL_DEMO_USERS: User[] = [
  { id: 'user-admin', email: 'admin@ncc.inst', name: 'Commanding Officer / Admin', role: 'ADMIN' },
  { id: 'user-ano', email: 'ano@ncc.inst', name: 'Capt. Dr. ANO Incharge', role: 'INSTRUCTOR' },
  { id: 'user-cadet', email: 'suo.cadet@ncc.inst', name: 'Senior Under Officer [SUO Cadet]', role: 'CADET', cadetId: 'cdt-001' },
  { id: 'user-public', email: 'visitor@ncc.inst', name: 'Public Visitor', role: 'PUBLIC' }
];

export const INITIAL_CADETS: Cadet[] = [
  // 3rd Year Cadets (Senior Rank Holders)
  {
    id: 'cdt-001',
    fullName: 'Senior Under Officer [Placeholder]',
    regimentalNo: 'RJ/24/SD/A/100101',
    rank: 'SUO',
    company: 'A Coy',
    bloodGroup: 'B+',
    joiningYear: 2024,
    currentYearLevel: '3rd Year',
    status: 'Active',
    contactNo: '+91-98290XXXX1',
    email: 'suo.cadet@ncc.inst',
    campsAttendedCount: 3,
    overallAttendancePercentage: 94.5
  },
  {
    id: 'cdt-002',
    fullName: 'Junior Under Officer 1 [Placeholder]',
    regimentalNo: 'RJ/24/SD/A/100102',
    rank: 'JUO',
    company: 'A Coy',
    bloodGroup: 'O+',
    joiningYear: 2024,
    currentYearLevel: '3rd Year',
    status: 'Active',
    contactNo: '+91-98290XXXX2',
    email: 'juo1@ncc.inst',
    campsAttendedCount: 2,
    overallAttendancePercentage: 91.0
  },
  {
    id: 'cdt-003',
    fullName: 'Company Quartermaster Sergeant [Placeholder]',
    regimentalNo: 'RJ/24/SD/A/100103',
    rank: 'CQMS',
    company: 'A Coy',
    bloodGroup: 'A+',
    joiningYear: 2024,
    currentYearLevel: '3rd Year',
    status: 'Active',
    campsAttendedCount: 2,
    overallAttendancePercentage: 88.0
  },

  // 2nd Year Cadets
  {
    id: 'cdt-004',
    fullName: 'Sergeant Cadet 1 [Placeholder]',
    regimentalNo: 'RJ/25/SD/A/100201',
    rank: 'Sgt',
    company: 'A Coy',
    bloodGroup: 'AB+',
    joiningYear: 2025,
    currentYearLevel: '2nd Year',
    status: 'Active',
    campsAttendedCount: 1,
    overallAttendancePercentage: 92.0
  },
  {
    id: 'cdt-005',
    fullName: 'Corporal Cadet 1 [Placeholder]',
    regimentalNo: 'RJ/25/SD/A/100202',
    rank: 'Cpl',
    company: 'A Coy',
    bloodGroup: 'O-',
    joiningYear: 2025,
    currentYearLevel: '2nd Year',
    status: 'Active',
    campsAttendedCount: 1,
    overallAttendancePercentage: 85.0
  },
  {
    id: 'cdt-006',
    fullName: 'Lance Corporal Cadet 1 [Placeholder]',
    regimentalNo: 'RJ/25/SD/A/100203',
    rank: 'L/Cpl',
    company: 'A Coy',
    bloodGroup: 'B+',
    joiningYear: 2025,
    currentYearLevel: '2nd Year',
    status: 'Active',
    campsAttendedCount: 1,
    overallAttendancePercentage: 79.5
  },

  // 1st Year Cadets (Fresh Recruits)
  {
    id: 'cdt-007',
    fullName: 'Recruit Cadet 101 [Placeholder]',
    regimentalNo: 'RJ/26/SD/A/100301',
    rank: 'Cadet',
    company: 'A Coy',
    bloodGroup: 'A+',
    joiningYear: 2026,
    currentYearLevel: '1st Year',
    status: 'Active',
    campsAttendedCount: 0,
    overallAttendancePercentage: 96.0
  },
  {
    id: 'cdt-008',
    fullName: 'Recruit Cadet 102 [Placeholder]',
    regimentalNo: 'RJ/26/SD/A/100302',
    rank: 'Cadet',
    company: 'A Coy',
    bloodGroup: 'B+',
    joiningYear: 2026,
    currentYearLevel: '1st Year',
    status: 'Active',
    campsAttendedCount: 0,
    overallAttendancePercentage: 88.5
  },
  {
    id: 'cdt-009',
    fullName: 'Recruit Cadet 103 [Placeholder]',
    regimentalNo: 'RJ/26/SW/A/100303',
    rank: 'Cadet',
    company: 'A Coy',
    bloodGroup: 'O+',
    joiningYear: 2026,
    currentYearLevel: '1st Year',
    status: 'Active',
    campsAttendedCount: 0,
    overallAttendancePercentage: 90.0
  }
];

export const INITIAL_CLASSES: ClassSession[] = [
  {
    id: 'cls-101',
    academicSessionId: 'session-2026-27',
    yearLevel: '2nd Year',
    trainingType: 'Drill',
    topic: 'Squad Drill & Turnout Movements',
    instructorName: 'Capt. Institutional ANO',
    location: 'Parade Ground',
    classDate: '2026-10-01',
    startTime: '07:00',
    durationHours: 2,
    totalEnrolled: 3,
    presentCount: 2,
    absentCount: 1,
    leaveCount: 0,
    qrSessionCode: 'QR-DRILL-10012',
    createdBy: 'user-ano',
    createdAt: '2026-10-01T07:00:00Z'
  },
  {
    id: 'cls-102',
    academicSessionId: 'session-2026-27',
    yearLevel: '3rd Year',
    trainingType: 'Weapon Training',
    topic: '0.22 Rifle Stripping, Assembling & Maintenance',
    instructorName: 'Subedar Major / Permanent Staff',
    location: 'Weapon Store / Firing Deck',
    classDate: '2026-09-28',
    startTime: '08:00',
    durationHours: 2,
    totalEnrolled: 3,
    presentCount: 3,
    absentCount: 0,
    leaveCount: 0,
    createdBy: 'user-ano',
    createdAt: '2026-09-28T08:00:00Z'
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-1', classId: 'cls-101', cadetId: 'cdt-004', status: 'PRESENT', markedAt: '2026-10-01T07:15:00Z', syncStatus: 'SYNCED' },
  { id: 'att-2', classId: 'cls-101', cadetId: 'cdt-005', status: 'PRESENT', markedAt: '2026-10-01T07:15:00Z', syncStatus: 'SYNCED' },
  { id: 'att-3', classId: 'cls-101', cadetId: 'cdt-006', status: 'ABSENT', markedAt: '2026-10-01T07:15:00Z', syncStatus: 'SYNCED' },
  
  { id: 'att-4', classId: 'cls-102', cadetId: 'cdt-001', status: 'PRESENT', markedAt: '2026-09-28T08:10:00Z', syncStatus: 'SYNCED' },
  { id: 'att-5', classId: 'cls-102', cadetId: 'cdt-002', status: 'PRESENT', markedAt: '2026-09-28T08:10:00Z', syncStatus: 'SYNCED' },
  { id: 'att-6', classId: 'cls-102', cadetId: 'cdt-003', status: 'PRESENT', markedAt: '2026-09-28T08:10:00Z', syncStatus: 'SYNCED' }
];

export const INITIAL_CAMPS: Camp[] = [
  {
    id: 'camp-1',
    campName: 'Combined Annual Training Camp (CATC-10)',
    category: 'CATC',
    location: 'NCC Training Ground, Barmer',
    startDate: '2026-11-10',
    endDate: '2026-11-19',
    description: '10-day residential annual training camp focusing on physical fitness, squad drill, firing competition, and obstacle course.',
    anoIncharge: 'Capt. Institutional ANO',
    achievements: 'Best Unit Trophy & Drill Competition Winners [Placeholder]',
    participatingCadetIds: ['cdt-001', 'cdt-002', 'cdt-004']
  },
  {
    id: 'camp-2',
    campName: 'National Integration Camp (NIC / EBSB)',
    category: 'NIC',
    location: 'Jaipur, Rajasthan',
    startDate: '2026-08-01',
    endDate: '2026-08-12',
    description: 'National integration program bringing together NCC cadets across 17 Directorates for cultural exchange and leadership.',
    anoIncharge: 'ANO Coordinator',
    achievements: 'Cultural Performance 1st Prize [Placeholder]',
    participatingCadetIds: ['cdt-001']
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: '78th Independence Day Flag Hoisting & Guard of Honour',
    category: 'Independence Day',
    eventDate: '2026-08-15',
    location: 'College Main Parade Ground',
    description: 'Official ceremonial Guard of Honour presented to the Principal / Chief Guest by 16 Raj BN NCC Cadets.',
    coverImageUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80',
    participantsCount: 54
  },
  {
    id: 'evt-2',
    title: 'Annual Blood Donation & Community Health Drive',
    category: 'Blood Donation',
    eventDate: '2026-09-12',
    location: 'College Auditorium & District Blood Bank',
    description: 'Social service initiative organized by NCC unit resulting in 110+ voluntary blood units donated.',
    coverImageUrl: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=800&q=80',
    participantsCount: 42
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'anc-1',
    title: 'Urgent: Drill Practice Schedule for Upcoming Battalion Inspection',
    content: 'All 1st, 2nd, and 3rd Year Cadets must report to the Parade Ground at 06:30 AM sharp in full Ceremonial Uniform with polished boots and berets.',
    priority: 'HIGH',
    publishDate: '2026-10-01',
    expiryDate: '2026-10-10',
    targetRole: 'ALL',
    isActive: true,
    createdBy: 'Capt. Institutional ANO'
  },
  {
    id: 'anc-2',
    title: 'Selection Trials for Republic Day Camp (RDC-2027)',
    content: 'Shortlisting trials for RDC squad drill, firing, and cultural events will take place on Saturday. Eligible 2nd Year cadets report to ANO office.',
    priority: 'NORMAL',
    publishDate: '2026-09-25',
    targetRole: 'CADET',
    isActive: true,
    createdBy: 'ANO Office'
  }
];

export const INITIAL_ALBUMS: Album[] = [
  { id: 'alb-1', title: 'Ceremonial Parade & Guard of Honour', category: 'Events', coverImageUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80', isPublic: true },
  { id: 'alb-2', title: 'CATC Camp Training & Firing Deck', category: 'Camps', coverImageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80', isPublic: true }
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'med-1',
    albumId: 'alb-1',
    title: 'Guard of Honour Inspection',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=1200&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=400&q=80',
    caption: 'Cadets presenting Guard of Honour to Chief Guest during institutional ceremony [Placeholder]',
    tags: 'Parade, Independence Day, Guard of Honour',
    isPublic: true,
    photographer: 'NCC Media Team',
    uploadedAt: '2026-08-15'
  },
  {
    id: 'med-2',
    albumId: 'alb-2',
    title: 'Drill Session at Parade Ground',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80',
    caption: 'Squad drill training under instruction of Permanent Staff [Placeholder]',
    tags: 'Drill, Training, Camp',
    isPublic: true,
    photographer: 'ANO Office',
    uploadedAt: '2026-09-10'
  }
];

export const INITIAL_ALUMNI: AlumniRecord[] = [
  {
    id: 'alm-1',
    fullName: 'Ex-SUO Alumni Cadet [Placeholder]',
    batchSession: '2022-25',
    rank: 'Senior Under Officer',
    majorAchievements: 'RDC Cadet 2024, Governors Award [Placeholder]',
    currentProfession: 'Indian Armed Forces / Public Services [Configurable]',
    photographUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    memories: 'The discipline and leadership learned at 16 Raj BN NCC shaped my character.'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Best Unit Trophy — Group HQ Inspection 2025',
    category: 'Institutional',
    achievementDate: '2025-12-15',
    description: 'Awarded 1st place in overall unit administration, parade turnout, and training standards across Rajasthan Group.',
    imageUrl: 'https://images.unsplash.com/photo-1579912437766-798725895782?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc-1',
    title: 'NCC Enrolment Form & Medical Fitness Certificate Format',
    category: 'Form',
    documentUrl: '#',
    fileSize: '450 KB',
    accessRole: 'PUBLIC',
    uploadedBy: 'ANO Office',
    createdAt: '2026-07-15'
  },
  {
    id: 'doc-2',
    title: 'Official NCC Cadet Handbook & Drill Manual 2026',
    category: 'Training Material',
    documentUrl: '#',
    fileSize: '3.2 MB',
    accessRole: 'CADET',
    uploadedBy: 'ANO Office',
    createdAt: '2026-08-01'
  }
];
