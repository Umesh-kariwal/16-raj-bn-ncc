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
  collegeName: 'Government Engineering College, Barmer',
  anoName: 'Capt. Institutional ANO Incharge',
  motto: 'Unity and Discipline (एकता और अनुशासन)',
  contactEmail: 'gecbarmer.ncc@gmail.com',
  contactPhone: '+91 9460394649',
  address: 'Barmer, Rajasthan, India',
  logoUrl: '/favicon.svg'
};

export const INITIAL_ACADEMIC_SESSIONS: AcademicSession[] = [
  { id: 'session-2026-27', yearLabel: '2026-27', isActive: true, startDate: '2026-07-01', endDate: '2027-06-30' },
  { id: 'session-2025-26', yearLabel: '2025-26', isActive: false, startDate: '2025-07-01', endDate: '2026-06-30' },
  { id: 'session-2024-25', yearLabel: '2024-25', isActive: false, startDate: '2024-07-01', endDate: '2025-06-30' }
];

export const INITIAL_DEMO_USERS: User[] = [
  { id: 'user-admin', email: 'admin@16rajncc.inst', name: 'Commanding Officer / Admin', role: 'ADMIN' },
  { id: 'user-ano', email: 'ano@16rajncc.inst', name: 'Capt. Institutional ANO Incharge', role: 'INSTRUCTOR' },
  { id: 'user-cadet', email: 'cadet001@16rajncc.inst', name: 'Cadet 001 [Demo Cadet]', role: 'CADET', cadetId: 'demo-cdt-001' },
  { id: 'user-public', email: 'visitor@16rajncc.inst', name: 'Public Visitor', role: 'PUBLIC' }
];

// Helper to generate synthetic demo cadets (Requirement 8)
const INDIAN_FIRST_NAMES = [
  'Vikram', 'Priya', 'Aditya', 'Meenakshi', 'Rahul', 'Ananya', 'Devendra', 'Kavita',
  'Siddharth', 'Pooja', 'Harsh', 'Neha', 'Gaurav', 'Sunita', 'Manish', 'Ritu',
  'Yash', 'Bhavna', 'Rohan', 'Sneha', 'Deepak', 'Swati', 'Karan', 'Divya', 'Suraj'
];

const INDIAN_LAST_NAMES = [
  'Singh Rathore', 'Sharma', 'Choudhary', 'Kanwar', 'Verma', 'Jat', 'Joshi', 'Rajpurohit',
  'Shekhawat', 'Meena', 'Gurjar', 'Saini', 'Bhati', 'Chauhan', 'Solanki', 'Gahlot'
];

const generateDemoCadets = (): Cadet[] => {
  const cadets: Cadet[] = [];
  
  for (let i = 1; i <= 90; i++) {
    const numStr = i.toString().padStart(3, '0');
    let yearLevel: '1st Year' | '2nd Year' | '3rd Year' = '1st Year';
    let rank = 'Cadet';
    let joiningYear = 2026;
    let regNoPrefix = '26';

    if (i <= 30) {
      yearLevel = '1st Year';
      rank = i % 5 === 0 ? 'CPL' : 'Cadet';
      joiningYear = 2026;
      regNoPrefix = '26';
    } else if (i <= 60) {
      yearLevel = '2nd Year';
      rank = i % 10 === 0 ? 'SGT' : (i % 3 === 0 ? 'CPL' : 'Cadet');
      joiningYear = 2025;
      regNoPrefix = '25';
    } else {
      yearLevel = '3rd Year';
      if (i === 61) rank = 'SUO';
      else if (i <= 64) rank = 'UO';
      else if (i <= 68) rank = 'CQMS';
      else if (i <= 75) rank = 'SGT';
      else rank = 'CPL';
      joiningYear = 2024;
      regNoPrefix = '24';
    }

    const company = i % 2 === 0 ? 'A Coy' : 'B Coy';
    const firstName = INDIAN_FIRST_NAMES[(i - 1) % INDIAN_FIRST_NAMES.length];
    const lastName = INDIAN_LAST_NAMES[(i - 1) % INDIAN_LAST_NAMES.length];

    cadets.push({
      id: `demo-cdt-${numStr}`,
      fullName: `${firstName} ${lastName} (${numStr})`,
      regimentalNo: `RJ/${regNoPrefix}/SD/A/100${numStr}`,
      rank,
      company,
      bloodGroup: ['A+', 'B+', 'O+', 'AB+'][i % 4],
      joiningYear,
      currentYearLevel: yearLevel,
      status: 'Active',
      contactNo: `+91-98290${numStr}12`,
      email: `cadet${numStr}@16rajncc.inst`,
      campsAttendedCount: yearLevel === '3rd Year' ? 2 : (yearLevel === '2nd Year' ? 1 : 0),
      overallAttendancePercentage: 85 + (i % 15)
    });
  }

  return cadets;
};

export const INITIAL_CADETS: Cadet[] = generateDemoCadets();

export const INITIAL_CLASSES: ClassSession[] = [
  {
    id: 'cls-001',
    academicSessionId: 'session-2026-27',
    yearLevel: '1st Year',
    trainingType: 'Drill',
    topic: 'Basic Squad Drill & Foot Movements',
    instructorName: 'Capt. Institutional ANO Incharge',
    location: 'College Parade Ground',
    classDate: '2026-09-20',
    startTime: '07:00',
    durationHours: 2.0,
    totalEnrolled: 30,
    presentCount: 28,
    absentCount: 2,
    leaveCount: 0,
    qrSessionCode: 'QR-2026-DRILL-1',
    qrExpiresAt: '2026-09-20T08:00:00Z',
    createdAt: '2026-09-20T06:30:00Z'
  },
  {
    id: 'cls-002',
    academicSessionId: 'session-2026-27',
    yearLevel: '2nd Year',
    trainingType: 'Weapon Training',
    topic: '.22 Rifle Stripping, Cleaning & Reassembling',
    instructorName: 'SGT Instructor',
    location: 'Armoury & Firing Range',
    classDate: '2026-09-21',
    startTime: '07:30',
    durationHours: 2.0,
    totalEnrolled: 30,
    presentCount: 27,
    absentCount: 3,
    leaveCount: 0,
    qrSessionCode: 'QR-2026-WT-2',
    qrExpiresAt: '2026-09-21T08:30:00Z',
    createdAt: '2026-09-21T07:00:00Z'
  },
  {
    id: 'cls-003',
    academicSessionId: 'session-2026-27',
    yearLevel: '3rd Year',
    trainingType: 'Map Reading',
    topic: 'Grid References & Prismatic Compass Operation',
    instructorName: 'SUO Cadet Instructor',
    location: 'Obstacle Course Field',
    classDate: '2026-09-22',
    startTime: '08:00',
    durationHours: 2.0,
    totalEnrolled: 30,
    presentCount: 29,
    absentCount: 1,
    leaveCount: 0,
    qrSessionCode: 'QR-2026-MR-3',
    qrExpiresAt: '2026-09-22T09:00:00Z',
    createdAt: '2026-09-22T07:30:00Z'
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-001', classId: 'cls-001', cadetId: 'demo-cdt-001', status: 'PRESENT', markedAt: '2026-09-20T07:10:00Z', syncStatus: 'SYNCED' },
  { id: 'att-002', classId: 'cls-001', cadetId: 'demo-cdt-002', status: 'PRESENT', markedAt: '2026-09-20T07:11:00Z', syncStatus: 'SYNCED' },
  { id: 'att-003', classId: 'cls-001', cadetId: 'demo-cdt-003', status: 'ABSENT', markedAt: '2026-09-20T07:12:00Z', syncStatus: 'SYNCED' }
];

export const INITIAL_CAMPS: Camp[] = [
  {
    id: 'camp-001',
    campName: 'Combined Annual Training Camp (CATC-X)',
    category: 'CATC',
    location: 'Jodhpur Military Station',
    startDate: '2026-10-10',
    endDate: '2026-10-20',
    description: '10-day intensive military training camp covering firing, obstacle course, map reading, and parade drill.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Best Company Drill Trophy & Firing Gold Medal'
  },
  {
    id: 'camp-002',
    campName: 'National Integration Camp (NIC)',
    category: 'NIC',
    location: 'Jaipur, Rajasthan',
    startDate: '2026-11-05',
    endDate: '2026-11-16',
    description: 'National cultural integration camp representing Rajasthan Directorate.',
    anoIncharge: 'Capt. Institutional ANO Incharge'
  },
  {
    id: 'camp-003',
    campName: 'Republic Day Camp (RDC-2026)',
    category: 'RDC',
    location: 'Garrison Parade Ground, New Delhi',
    startDate: '2026-01-01',
    endDate: '2026-01-29',
    description: 'Prestigious national camp culminating in Prime Minister Banner and Rajpath Ceremonial Parade contingent marching.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'PM Banner Contingent Drill Shield'
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-001',
    title: 'Swachh Bharat Abhiyan & Tree Plantation Drive',
    category: 'Social Service',
    eventDate: '2026-08-15',
    location: 'College Campus & Highway Surroundings',
    description: 'Annual Independence Day cleanliness and 500 sapling plantation drive organized by 16 Raj BN NCC cadets.'
  },
  {
    id: 'evt-002',
    title: 'Voluntary Blood Donation Camp',
    category: 'Blood Donation',
    eventDate: '2026-09-05',
    location: 'Government Hospital Barmer',
    description: 'Blood donation drive resulting in 75 units donated by 16 Raj BN NCC cadets.'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'anc-001',
    title: 'CATC-X Camp Selection Trials Announcement',
    content: 'Selection trials for CATC-X Jodhpur will take place on Saturday at 06:30 AM on the Parade Ground. Attendance mandatory for 1st & 2nd Year cadets.',
    priority: 'HIGH',
    publishDate: '2026-09-18',
    targetRole: 'ALL',
    isActive: true,
    createdBy: 'ANO Office'
  },
  {
    id: 'anc-002',
    title: 'Uniform Inspection & Badge Distribution',
    content: 'All 2nd Year cadets must report in full ceremonial uniform for quarterly ANO inspection.',
    priority: 'NORMAL',
    publishDate: '2026-09-15',
    targetRole: 'CADET',
    isActive: true,
    createdBy: 'ANO Office'
  }
];

export const INITIAL_ALBUMS: Album[] = [
  {
    id: 'alb-001',
    title: 'Parade Drill & Weapon Training 2026',
    category: 'Training',
    description: 'Cadet drill sessions and weapon training practice on college parade ground.',
    isPublic: true
  },
  {
    id: 'alb-002',
    title: 'Independence Day Celebrations 2026',
    category: 'Events',
    description: 'Ceremonial parade, flag hoisting, and guard of honour.',
    isPublic: true
  },
  {
    id: 'alb-003',
    title: 'Annual Training Camps (CATC & NIC)',
    category: 'Camps',
    description: 'Obstacle courses, rifle target range firing, and camp cultural events.',
    isPublic: true
  }
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'med-001',
    albumId: 'alb-001',
    title: 'Cadet Squad Drill Practice',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80',
    caption: '16 Raj BN NCC cadets practicing squad drill formation.',
    isPublic: true,
    photographer: 'NCC Media Team',
    uploadedAt: '2026-09-15T10:00:00Z'
  },
  {
    id: 'med-002',
    albumId: 'alb-002',
    title: 'Guard of Honour Independence Day',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=400&q=80',
    caption: '16 Raj BN NCC Guard of Honour contingent during Flag Hoisting.',
    isPublic: true,
    photographer: 'College Photographer',
    uploadedAt: '2026-08-15T09:00:00Z'
  },
  {
    id: 'med-003',
    albumId: 'alb-001',
    title: '.22 Rifle Firing Target Range Practice',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=400&q=80',
    caption: 'Cadet rifle firing practice at 25-yard target range.',
    isPublic: true,
    photographer: 'Range Officer',
    uploadedAt: '2026-09-10T11:00:00Z'
  },
  {
    id: 'med-004',
    albumId: 'alb-003',
    title: 'CATC Obstacle Course & Tactical Camp',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=400&q=80',
    caption: '10-day CATC obstacle course training and tactical camp site.',
    isPublic: true,
    photographer: 'Camp Media Officer',
    uploadedAt: '2026-07-20T14:00:00Z'
  },
  {
    id: 'med-005',
    albumId: 'alb-002',
    title: 'Republic Day Ceremonial Marching Contingent',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=400&q=80',
    caption: 'Marching contingent representing 16 Raj BN NCC on Republic Day.',
    isPublic: true,
    photographer: 'State PRO',
    uploadedAt: '2026-01-26T10:00:00Z'
  },
  {
    id: 'med-006',
    albumId: 'alb-003',
    title: 'Social Service Tree Plantation Drive',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?auto=format&fit=crop&w=400&q=80',
    caption: 'Cadets planting saplings during Swachh Bharat cleanliness drive.',
    isPublic: true,
    photographer: 'NCC Social Cell',
    uploadedAt: '2026-08-16T12:00:00Z'
  }
];

export const INITIAL_ALUMNI: AlumniRecord[] = [
  {
    id: 'alm-001',
    fullName: 'Ex-SUO Institutional Alumnus',
    batchSession: '2022-25',
    rank: 'SUO',
    majorAchievements: 'Gold Medal Firing CATC & Republic Day Contingent Leader',
    currentProfession: 'Lieutenant, Indian Army (Commissioned via CDS)',
    contactOptIn: true,
    memories: '16 Raj BN NCC gave me the discipline, leadership, and determination to clear SSB.'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-001',
    title: 'Best Battalion Contingent Banner 2025',
    category: 'Institutional',
    achievementDate: '2025-12-10',
    description: 'Awarded Best College Unit Contingent banner at Group HQ level.'
  }
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc-001',
    title: 'NCC Enrolment Form & Medical Fitness Certificate Format',
    category: 'Form',
    documentUrl: '#',
    fileSize: '450 KB',
    accessRole: 'PUBLIC',
    uploadedBy: 'ANO Office'
  },
  {
    id: 'doc-002',
    title: 'Annual Training Calendar & Camp Schedule 2026-27',
    category: 'Circular',
    documentUrl: '#',
    fileSize: '1.2 MB',
    accessRole: 'CADET',
    uploadedBy: 'ANO Office'
  }
];
