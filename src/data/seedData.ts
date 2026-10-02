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

const INDIAN_FIRST_NAMES = [
  'Vikram', 'Priya', 'Aditya', 'Meenakshi', 'Rahul', 'Ananya', 'Devendra', 'Kavita',
  'Siddharth', 'Pooja', 'Harsh', 'Neha', 'Gaurav', 'Sunita', 'Manish', 'Ritu',
  'Yash', 'Bhavna', 'Rohan', 'Sneha', 'Deepak', 'Swati', 'Karan', 'Divya', 'Suraj'
];

const INDIAN_LAST_NAMES = [
  'Singh Rathore', 'Sharma', 'Choudhary', 'Kanwar', 'Verma', 'Jat', 'Joshi', 'Rajpurohit',
  'Shekhawat', 'Meena', 'Gurjar', 'Saini', 'Bhati', 'Chauhan', 'Solanki', 'Gahlot'
];

// DATASET 1: 23 SECOND YEAR CADETS (VERIFIED REGIMENT NUMBERS)
const SECOND_YEAR_CADETS_RAW = [
  { name: 'SAMANDRA SINGH', regNo: 'RJ2024SDIA6750186', div: 'SD' },
  { name: 'VINITA TAK', regNo: 'RJ2024SWIA6750193', div: 'SW' },
  { name: 'MAHAK KHATRI', regNo: 'RJ2024SWIA6750181', div: 'SW' },
  { name: 'NITIN DADHICH', regNo: 'RJ2024SDIA6750173', div: 'SD' },
  { name: 'SOURAV SAINI', regNo: 'RJ2024SDIA6750176', div: 'SD' },
  { name: 'UMESH JAT', regNo: 'RJ2024SDIA6750187', div: 'SD' },
  { name: 'DINESH KUMAR', regNo: 'RJ2024SDIA6750191', div: 'SD' },
  { name: 'ANKIT KUMAR SUTHAR', regNo: 'RJ2024SDIA6750194', div: 'SD' },
  { name: 'KHUSHWANT PARIHAR', regNo: 'RJ2024SDIA6750188', div: 'SD' },
  { name: 'MAHAK', regNo: 'RJ2024SWIA6750180', div: 'SW' },
  { name: 'DIMPLE DEORA', regNo: 'RJ2024SWIA6750179', div: 'SW' },
  { name: 'BHAGWATI GOUR', regNo: 'RJ2024SWIA6750184', div: 'SW' },
  { name: 'VINAY PRATAP SINGH', regNo: 'RJ2024SDIA6750195', div: 'SD' },
  { name: 'ABHISHEK MEENA', regNo: 'RJ2024SDIA6750172', div: 'SD' },
  { name: 'NARENDRA SINGH', regNo: 'RJ2024SDIA6750183', div: 'SD' },
  { name: 'RAJU RAM', regNo: 'RJ2024SDIA6750185', div: 'SD' },
  { name: 'SONALI', regNo: 'RJ2024SWIA6750182', div: 'SW' },
  { name: 'ASHVIN CHAUDHARY', regNo: 'RJ2024SDIA6750174', div: 'SD' },
  { name: 'SONAM KUNWAR CHUNDAWAT', regNo: 'RJ2024SWIA6750330', div: 'SW' },
  { name: 'VISHNU KUMAR', regNo: 'RJ2024SDIA6750320', div: 'SD' },
  { name: 'ABHISHEK GOUR', regNo: 'RJ2024SDIA6750177', div: 'SD' },
  { name: 'ANURADHA SISODIYA', regNo: 'RJ2024SWIA6750192', div: 'SW' },
  { name: 'RAKSHA CHOUDHARY', regNo: 'RJ2024SWIA6751088', div: 'SW' }
];

// DATASET 2: 20 FIRST YEAR CADETS (TEMP REGIMENT NUMBERS)
const FIRST_YEAR_TEMP_CADETS_RAW = [
  { name: 'YAGNESH UPADHYAY', tempNo: 'TEMP-NCC-0001' },
  { name: 'MAHENDRA KUMAR', tempNo: 'TEMP-NCC-0002' },
  { name: 'DHIRAJ', tempNo: 'TEMP-NCC-0003' },
  { name: 'HIMANSHU', tempNo: 'TEMP-NCC-0004' },
  { name: 'ANITA CHOUDHARY', tempNo: 'TEMP-NCC-0005' },
  { name: 'TANISHA DADHICH', tempNo: 'TEMP-NCC-0006' },
  { name: 'NITU', tempNo: 'TEMP-NCC-0007' },
  { name: 'VIMLA', tempNo: 'TEMP-NCC-0008' },
  { name: 'MAYANK CHOUDHARY', tempNo: 'TEMP-NCC-0009' },
  { name: 'AJAY PAL SINGH', tempNo: 'TEMP-NCC-0010' },
  { name: 'SURESH', tempNo: 'TEMP-NCC-0011' },
  { name: 'AYAN CHHIPA', tempNo: 'TEMP-NCC-0012' },
  { name: 'ANIL CHOUDHARY', tempNo: 'TEMP-NCC-0013' },
  { name: 'GAJENDRA THORI', tempNo: 'TEMP-NCC-0014' },
  { name: 'NAVAL PRAJAPAT', tempNo: 'TEMP-NCC-0015' },
  { name: 'JASRAJ', tempNo: 'TEMP-NCC-0016' },
  { name: 'AMEDA RAM', tempNo: 'TEMP-NCC-0017' },
  { name: 'RAN SINGH', tempNo: 'TEMP-NCC-0018' },
  { name: 'LALIT', tempNo: 'TEMP-NCC-0019' },
  { name: 'TILOK CHAND', tempNo: 'TEMP-NCC-0020' }
];

const generateOfficialCadets = (): Cadet[] => {
  const cadets: Cadet[] = [];

  // 1. Seed 23 Second Year Cadets (Dataset 1)
  SECOND_YEAR_CADETS_RAW.forEach((item, index) => {
    const num = index + 1;
    const numStr = num.toString().padStart(3, '0');
    cadets.push({
      id: `cdt-2nd-${numStr}`,
      fullName: item.name,
      regimentalNo: item.regNo,
      rank: index === 0 ? 'Sgt' : (index < 5 ? 'Cpl' : 'Cadet'),
      company: index % 2 === 0 ? 'A Coy' : 'B Coy',
      bloodGroup: ['A+', 'B+', 'O+', 'AB+'][index % 4],
      joiningYear: 2025,
      currentYearLevel: '2nd Year',
      status: 'Active',
      division: item.div,
      isTemporaryRegimentNumber: false,
      contactNo: `+91-98290${numStr}18`,
      email: `${item.name.toLowerCase().replace(/\s+/g, '')}@16rajncc.inst`,
      campsAttendedCount: 1,
      overallAttendancePercentage: 88 + (index % 10),
      createdAt: '2025-07-01T00:00:00Z',
      updatedAt: '2026-10-02T00:00:00Z'
    });
  });

  // 2. Seed 20 First Year Cadets with TEMP-NCC placeholders (Dataset 2)
  FIRST_YEAR_TEMP_CADETS_RAW.forEach((item, index) => {
    const num = index + 1;
    const numStr = num.toString().padStart(3, '0');
    cadets.push({
      id: `cdt-1st-${numStr}`,
      fullName: item.name,
      regimentalNo: item.tempNo,
      rank: 'Cadet',
      company: index % 2 === 0 ? 'A Coy' : 'B Coy',
      bloodGroup: ['O+', 'B+', 'A+', 'AB+'][index % 4],
      joiningYear: 2026,
      currentYearLevel: '1st Year',
      status: 'Active',
      division: ['ANITA', 'TANISHA', 'NITU', 'VIMLA'].some(w => item.name.includes(w)) ? 'SW' : 'SD',
      isTemporaryRegimentNumber: true,
      contactNo: `+91-94140${numStr}20`,
      email: `${item.name.toLowerCase().replace(/\s+/g, '')}@16rajncc.inst`,
      campsAttendedCount: 0,
      overallAttendancePercentage: 82 + (index % 12),
      createdAt: '2026-07-01T00:00:00Z',
      updatedAt: '2026-10-02T00:00:00Z'
    });
  });

  // 3. Seed 20 Third Year Senior Cadets (SUO / Ranks)
  const THIRD_YEAR_NAMES = [
    'VIKRAM SINGH RATHORE', 'MEENAKSHI KANWAR', 'ADITYA SHARMA', 'DEVENDRA JAT', 'POOJA CHOUDHARY',
    'SIDDHARTH RAJPUROHIT', 'HARSH VERMA', 'KAVITA MEENA', 'GAURAV SHEKHAWAT', 'NEHA GOUR',
    'MANISH BHATI', 'RITU SAKTAWAT', 'YASH CHAUHAN', 'BHAVNA SOLANKI', 'ROHAN GAHLOT',
    'SNEHA JOSHI', 'DEEPAK GURJAR', 'SWATI SAINI', 'KARAN SINGH', 'DIVYA KANWAR'
  ];

  THIRD_YEAR_NAMES.forEach((name, index) => {
    const num = index + 1;
    const numStr = num.toString().padStart(3, '0');
    let rank: 'SUO' | 'JUO' | 'CQMS' | 'Sgt' | 'Cpl' = 'Cpl';
    if (index === 0) rank = 'SUO';
    else if (index <= 2) rank = 'JUO';
    else if (index <= 4) rank = 'CQMS';
    else if (index <= 10) rank = 'Sgt';

    cadets.push({
      id: `cdt-3rd-${numStr}`,
      fullName: name,
      regimentalNo: `RJ2024SDIA6750${200 + index}`,
      rank,
      company: index % 2 === 0 ? 'A Coy' : 'B Coy',
      bloodGroup: ['A+', 'B+', 'O+', 'AB+'][index % 4],
      joiningYear: 2024,
      currentYearLevel: '3rd Year',
      status: 'Active',
      division: ['MEENAKSHI', 'POOJA', 'KAVITA', 'NEHA', 'RITU', 'BHAVNA', 'SNEHA', 'SWATI', 'DIVYA'].some(w => name.includes(w)) ? 'SW' : 'SD',
      isTemporaryRegimentNumber: false,
      contactNo: `+91-98295${numStr}30`,
      email: `${name.toLowerCase().replace(/\s+/g, '')}@16rajncc.inst`,
      campsAttendedCount: 2,
      overallAttendancePercentage: 92 + (index % 7),
      createdAt: '2024-07-01T00:00:00Z',
      updatedAt: '2026-10-02T00:00:00Z'
    });
  });

  return cadets;
};

export const INITIAL_CADETS: Cadet[] = generateOfficialCadets();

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
    totalEnrolled: 26,
    presentCount: 25,
    absentCount: 1,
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
    totalEnrolled: 18,
    presentCount: 17,
    absentCount: 1,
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
    totalEnrolled: 20,
    presentCount: 20,
    absentCount: 0,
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
    location: 'Jodhpur Military Station, Rajasthan',
    startDate: '2026-10-10',
    endDate: '2026-10-20',
    description: '10-day mandatory military training camp covering 0.22 rifle target range firing, 10-obstacle course, squad parade drill, and map reading.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Best Company Drill Trophy & Firing Gold Medal',
    campLevel: 'Battalion / Group Level',
    syllabus: [
      '.22 Rifle 25-Yard Range Marksmanship',
      '10-Obstacle Course (Gate Vault, High Wall, Zig-Zag)',
      'Squad Parade Drill & Turnout Inspection',
      'Prismatic Compass Map Reading & Grid Bearings'
    ],
    benefits: [
      'Mandatory prerequisite for NCC "B" & "C" Certificate examinations',
      'Develops high physical stamina, teamwork, and tactical endurance',
      'Qualifies cadets for selection into RDC & TSC State Contingents'
    ],
    dailySchedule: '05:00 AM Physical Training (PT) → 07:30 AM Parade Drill → 10:30 AM Range Firing & Weapon Class → 04:00 PM Obstacle Training → 07:00 PM Cultural Evening & Roll Call'
  },
  {
    id: 'camp-002',
    campName: 'National Integration Camp (NIC / EBSB)',
    category: 'NIC',
    location: 'Jaipur & Udaipur, Rajasthan',
    startDate: '2026-11-05',
    endDate: '2026-11-16',
    description: 'National cultural integration camp bringing together 600+ cadets from 17 State Directorates across India under Ek Bharat Shreshtha Bharat.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: '1st Prize Inter-Directorate Cultural Folk Dance',
    campLevel: 'All-India National Level',
    syllabus: [
      'Cultural Exchange & Folk Dance Competitions',
      'National Heritage Seminars & Leadership Workshops',
      'Inter-Directorate Quiz & Public Speaking',
      'Ceremonial Flag Area Exhibition'
    ],
    benefits: [
      'Enhances national integration, secular outlook & interpersonal communication',
      'Special Directorate Commendation Certificate for SSB Interview',
      'Direct weightage in Armed Forces Officer Selection'
    ],
    dailySchedule: '06:00 AM Yoga & PT → 09:00 AM Cultural Rehearsals → 11:30 AM National Integration Seminars → 05:00 PM Inter-State Competitions → 08:00 PM Cultural Gala'
  },
  {
    id: 'camp-003',
    campName: 'Republic Day Camp (RDC-2026 New Delhi)',
    category: 'RDC',
    location: 'Garrison Parade Ground, New Delhi',
    startDate: '2026-01-01',
    endDate: '2026-01-29',
    description: 'The pinnacle national camp of NCC. Selected cadets represent Rajasthan Directorate at Kartavya Path Guard of Honour, Prime Minister Banner Rally, and High Tea receptions.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Prime Minister Banner Contingent Drill Shield',
    campLevel: 'Apex All-India National Level',
    syllabus: [
      'Kartavya Path Ceremonial Marching Contingent',
      'Prime Minister Rally Drill & Flag Area Creation',
      'VVIP Guard of Honour for President & Defence Minister',
      'All-India Best Cadet Competition'
    ],
    benefits: [
      'Highest national honor for an NCC Cadet in India',
      'Direct SSB Interview priority for Army, Navy & Air Force Direct Entry',
      'State Governor & Chief Minister Commendation Cards with cash incentives'
    ],
    dailySchedule: '04:30 AM Ceremonial Turnout Inspection → 06:00 AM Kartavya Path Rehearsals → 02:00 PM PM Rally Drill → 07:00 PM VVIP Reception Showcase'
  },
  {
    id: 'camp-004',
    campName: 'Thal Sainik Camp (TSC Army Wing)',
    category: 'TSC',
    location: 'DG NCC Camp Complex, New Delhi',
    startDate: '2026-09-01',
    endDate: '2026-09-12',
    description: 'Specialized military commando-style camp focusing on advanced obstacle course speed runs, map reading, judging distance, and weapon firing precision.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Gold Medal Obstacle Course & Silver Firing Trophy',
    campLevel: 'All-India Specialized Military Level',
    syllabus: [
      'Advanced 10-Obstacle Course Speed Competition',
      'Night Map Reading & Prismatic Compass Navigation',
      'Judging Distance & Field Signals',
      'Snap Firing & Weapon Assembling Drills'
    ],
    benefits: [
      'Commando-style military tactical training recognized by SSB Boards',
      '20 Extra Bonus Marks in Agniveer & Indian Army Direct Recruitment',
      'Special TSC Commendation Badge on Uniform'
    ],
    dailySchedule: '05:00 AM Obstacle Speed Runs → 08:30 AM Map Reading Test → 11:30 AM Snap Firing Range → 03:30 PM Tactical Field Craft → 07:00 PM Roll Call'
  },
  {
    id: 'camp-005',
    campName: 'All India Trekking Camp (Mount Abu / Sirohi)',
    category: 'Trekking',
    location: 'Mount Abu, Sirohi & Garhwal Hills',
    startDate: '2026-05-10',
    endDate: '2026-05-20',
    description: 'High-altitude mountain trekking expedition covering 60+ km terrain, rock climbing, wilderness survival, and environmental conservation.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Completed 65 km Mountain Trail Certificate',
    campLevel: 'All-India Adventure Level',
    syllabus: [
      '60+ km Mountain Trail Navigation & Trekking',
      'High-Altitude Survival Techniques & Wilderness First Aid',
      'Rock Climbing & Rappelling Basics',
      'Environmental Conservation & Eco-Awareness'
    ],
    benefits: [
      'Builds supreme physical endurance, stamina, and outdoor mental toughness',
      'Official Adventure Trekking Badge awarded by DG NCC',
      'High weightage for Adventure Sports & Armed Forces SSB'
    ],
    dailySchedule: '05:30 AM Mountain Briefing → 06:30 AM 15-km Daily Trek Trail → 02:00 PM Base Camp Setup → 05:30 PM Wilderness Survival Lectures → 08:00 PM Campfire'
  },
  {
    id: 'camp-006',
    campName: 'Army Attachment Camp (AAC Infantry Brigade)',
    category: 'Army Attachment',
    location: 'Jodhpur Military Garrison / Infantry Unit',
    startDate: '2026-08-01',
    endDate: '2026-08-15',
    description: '15-day immersive attachment with regular Indian Army Infantry Units, experiencing live firing, 7.62 SLR & LMG overview, tactical field drills, and officer mess routines.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Best Attached Unit Cadet Commendation',
    campLevel: 'Regular Indian Army Garrison Level',
    syllabus: [
      'Infantry Battle Tactics & Section Formations',
      '7.62mm SLR & LMG Weapon Familiarization',
      'Army Physical Efficiency Test (BPET / PPT)',
      'Officer Mess Etiquette & Military Life Experience'
    ],
    benefits: [
      'Direct firsthand experience of regular Indian Army Officer life',
      'Army Brigade Commander Attachment Certificate',
      'Immense motivation and practical advantage in SSB Interviews'
    ],
    dailySchedule: '05:30 AM Army Battalion PT → 08:00 AM Unit Parade → 10:30 AM Tactical Battle Drill → 04:00 PM Weapon Simulator & Sports → 07:30 PM Officer Mess Briefing'
  },
  {
    id: 'camp-007',
    campName: 'Youth Exchange Programme (YEP Foreign Delegation)',
    category: 'YEP',
    location: 'United Kingdom, Russia, Singapore & Vietnam',
    startDate: '2026-11-20',
    endDate: '2026-12-05',
    description: 'International diplomatic youth exchange camp representing India & DG NCC abroad across partner country military academies and youth organizations.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'DG NCC International Ambassador Commendation',
    campLevel: 'Apex International Delegation Level',
    syllabus: [
      'Diplomatic Representation & Foreign Military Academy Visits',
      'International Youth Leadership Seminars & Roundtables',
      'Indian Cultural Heritage Presentations Abroad',
      'Embassy Receptions & Cross-Nation Youth Exchange'
    ],
    benefits: [
      'Highest international honor attainable by an Indian NCC Cadet',
      'Direct Commendation Badge from Director General NCC',
      'Supreme preference in Armed Forces Officer Selection (SSB) & Foreign Service'
    ],
    dailySchedule: '07:00 AM Embassy Briefing → 09:30 AM Foreign Academy Delegation Tour → 02:00 PM International Youth Roundtable → 07:00 PM Diplomatic Cultural Banquet'
  },
  {
    id: 'camp-008',
    campName: 'Annual Training Camp (ATC Unit Camp)',
    category: 'ATC',
    location: 'Barmer Battalion Ground & Garrison',
    startDate: '2026-07-15',
    endDate: '2026-07-24',
    description: 'Fundamental 10-day battalion training camp establishing basic military discipline, rifle cleaning, squad drill turnout, and hygiene for 1st & 2nd Year cadets.',
    anoIncharge: 'Capt. Institutional ANO Incharge',
    achievements: 'Best Battalion Squad Drill Shield',
    campLevel: 'Unit / Battalion Level',
    syllabus: [
      'Foundational Foot Drill & Turnout Inspection',
      '.22 Rifle Stripping, Cleaning & Safety Drills',
      'Basic First Aid, Camp Hygiene & Sanitation',
      'Inter-Company Sports & Team Building'
    ],
    benefits: [
      'Core foundational camp mandatory for 1st & 2nd Year Cadets',
      'Fulfills annual 10-day camp criteria for Certificate "A" and "B" exams',
      'Teaches fundamental military order, punctuality & camaraderie'
    ],
    dailySchedule: '05:30 AM Morning PT → 07:30 AM Squad Drill → 10:30 AM Weapon Theory → 04:00 PM Battalion Sports → 07:00 PM Roll Call & Night Briefing'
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
    title: 'Annual Training Camps (CATC, NIC & Trekking)',
    category: 'Camps',
    description: 'Obstacle courses, rifle target range firing, and mountain trekking camps.',
    isPublic: true
  }
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'med-001',
    albumId: 'alb-001',
    title: 'Cadet Squad Drill Practice',
    mediaType: 'IMAGE',
    url: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=400&q=80',
    caption: '16 Raj BN NCC cadets practicing squad drill formation.',
    isPublic: true,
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
    uploadedAt: '2026-08-15T09:00:00Z'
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
