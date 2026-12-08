export type DemoTabId = 'stay' | 'pulse' | 'exchange' | 'placements' | 'hub';

export interface CoreModule {
  number: string;
  id: string;
  title: string;
  scope: string;
  summary: string;
  workflow: string;
  highlights: string[];
  demoTab?: DemoTabId;
  featured?: boolean;
}

export interface StayListing {
  id: string;
  name: string;
  type: 'PG' | 'Room' | 'Flat' | 'Mess';
  pricePerMonth: number;
  distanceKm: number;
  area: string;
  occupancy: string;
  availability: 'Available Now' | '2 Slots Left' | 'Waitlist Open';
  verifiedBy: string;
  facilities: string[];
  ownerName: string;
  ownerContact: string;
  notes: string;
}

export type IssueStatus = 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved';

export interface CampusIssue {
  id: string;
  category: 'Wi-Fi' | 'Classroom' | 'Lab' | 'Cleanliness' | 'Canteen' | 'Library' | 'Transport' | 'Academic';
  title: string;
  location: string;
  reportedBy: string;
  reportedAt: string;
  status: IssueStatus;
  assignedTo: string;
  upvotes: number;
  description: string;
}

export interface ExchangeItem {
  id: string;
  title: string;
  category: 'Calculator' | 'Instruments' | 'Textbooks' | 'Lab Gear';
  condition: 'Like New' | 'Good' | 'Lightly Used';
  price: number;
  originalPrice: number;
  seller: string;
  department: string;
  status: 'Available' | 'Sold';
  postedAt: string;
  notes: string;
}

export interface PlacementDrive {
  id: string;
  company: string;
  role: string;
  ctc: string;
  type: 'Full-Time' | 'Internship + PPO';
  minCgpa: number;
  branches: string[];
  deadline: string;
  verifiedBy: string;
  prepTopics: string[];
  applied?: boolean;
}

export interface OfficialNotice {
  id: string;
  title: string;
  department: string;
  date: string;
  category: 'Academic Calendar' | 'Examination' | 'Timetable' | 'Facilities';
  summary: string;
}

export interface CampusContact {
  department: string;
  person: string;
  extension: string;
  hours: string;
}

export interface CommunityPost {
  id: string;
  topic: 'Senior Guidance' | 'Club Event' | 'Peer Help' | 'Competition';
  title: string;
  author: string;
  yearBranch: string;
  postedAt: string;
  replies: number;
  summary: string;
}

export interface DemoNotification {
  id: string;
  module: string;
  message: string;
  time: string;
  unread: boolean;
}

export const PROBLEM_POINTS = [
  'Finding suitable PGs, rooms, flats, and affordable daily messes through unverified word-of-mouth.',
  'Reporting classroom, Wi-Fi, lab, or hostel issues without knowing who received them or when they will be fixed.',
  'Hunting for affordable second-hand calculators, textbooks, and lab coats across scattered WhatsApp groups.',
  'Missing official circulars, placement drive deadlines, and student club events buried in separate channels.',
];

export const VISION_CHAIN = [
  { step: '01', title: 'One Platform', detail: 'Single verified login with college email or student ID.' },
  { step: '02', title: 'Multiple Student Needs', detail: 'Stay, food, campus fixes, exchange, notices, placements, and community.' },
  { step: '03', title: 'Verified Information', detail: 'Moderated listings, official circulars, and vetted company drives.' },
  { step: '04', title: 'Faster Action', detail: 'Structured workflows that resolve requests instead of losing them in chat.' },
];

export const CORE_MODULES: CoreModule[] = [
  {
    number: '01',
    id: 'stay-food',
    title: 'Stay & Food Finder',
    scope: 'PGs · Rooms · Flats · Mess',
    summary:
      'Search and filter verified off-campus PGs, shared flats, single rooms, and student messes by monthly rent, walking distance, amenities, and real-time slot availability.',
    workflow: 'Search · Filter · Compare',
    highlights: [
      'Filter by monthly budget, walking radius, Wi-Fi, laundry, and meal plans',
      'Direct verified owner contact without brokerage middlemen',
      'Clear availability status updated for incoming semester cohorts',
    ],
    demoTab: 'stay',
    featured: true,
  },
  {
    number: '02',
    id: 'college-pulse',
    title: 'CollegePulse',
    scope: 'Report & track campus issues',
    summary:
      'Submit classroom, lab, Wi-Fi, cleanliness, canteen, library, transport, or academic issues with exact location and track transparent resolution stages.',
    workflow: 'Submit → Track → Resolve',
    highlights: [
      'Categorized tickets routed directly to facility or IT teams',
      'Live status progression from Submitted to Resolved',
      'Structured resolution audit trail for campus administration',
    ],
    demoTab: 'pulse',
    featured: true,
  },
  {
    number: '03',
    id: 'student-exchange',
    title: 'Student Exchange',
    scope: 'Buy · Sell · Share used items',
    summary:
      'Peer-to-peer campus marketplace for approved study and hostel essentials—scientific calculators, drawing instruments, textbooks, and lab coats—with condition and sold status.',
    workflow: 'List · Find · Reuse',
    highlights: [
      'Student-verified listings with clear condition grading',
      'One-tap Sold status updates so students never chase stale posts',
      'Lower semester expenses by reusing senior study kits',
    ],
    demoTab: 'exchange',
  },
  {
    number: '04',
    id: 'college-hub',
    title: 'College Hub',
    scope: 'Notices · Timetable · Contacts',
    summary:
      'Central official desk for verified notices and circulars, department contacts, academic calendar, timetables, campus facilities, map landmarks, and emergency numbers.',
    workflow: 'Official · Organized · Always Current',
    highlights: [
      'Verified circulars from Registrar, Exam Cell, and Departments',
      'Quick directory of faculty, hostel wardens, and emergency contacts',
      'Academic calendar, class schedules, and club committee rosters',
    ],
    demoTab: 'hub',
  },
  {
    number: '05',
    id: 'placement-hub',
    title: 'Placement Hub',
    scope: 'Drives · Eligibility · Resources',
    summary:
      'Verified campus placement drives and internships with branch and CGPA eligibility filters, transparent role and CTC specs, application deadlines, and interview prep kits.',
    workflow: 'Filter Eligibility · Apply · Set Reminder',
    highlights: [
      'Instant CGPA and branch eligibility matching for every drive',
      'Transparent role breakdown, CTC structure, and deadline alerts',
      'Curated aptitude, coding, and senior interview prep notes',
    ],
    demoTab: 'placements',
  },
  {
    number: '06',
    id: 'community',
    title: 'Student Community',
    scope: 'Seniors · Clubs · Events',
    summary:
      'Structured campus network connecting juniors with seniors for coursework guidance, project teams, club recruitments, hackathons, and campus competitions.',
    workflow: 'Ask · Connect · Participate',
    highlights: [
      'Senior-to-junior mentorship across branches and electives',
      'Club recruitment notices, cultural fests, and tech competitions',
      'Verified student profiles keeping discussions helpful and safe',
    ],
    demoTab: 'hub',
  },
  {
    number: '07',
    id: 'notifications',
    title: 'Smart Notifications',
    scope: 'Relevant alerts & reminders',
    summary:
      'Personalized, low-noise alerts tied directly to your branch, applied placement drives, open CollegePulse tickets, and saved campus notices.',
    workflow: 'Targeted · Timely · Zero Spam',
    highlights: [
      'Deadline reminders before placement registrations close',
      'Instant ticket updates whenever campus administration acts',
      'Filtered notices relevant to your year and department',
    ],
  },
];

export const INITIAL_STAY_LISTINGS: StayListing[] = [
  {
    id: 'stay-101',
    name: 'Shivalik Scholars Residency',
    type: 'PG',
    pricePerMonth: 7200,
    distanceKm: 0.4,
    area: 'North Gate Road',
    occupancy: 'Double Sharing',
    availability: 'Available Now',
    verifiedBy: 'Campus X Field Team',
    facilities: ['Wi-Fi', 'Meals Included', 'Laundry', 'Study Desk'],
    ownerName: 'Rakesh Kulkarni',
    ownerContact: '+91 98230 41182',
    notes: '24/7 power backup, RO drinking water, quiet study hours after 10 PM.',
  },
  {
    id: 'stay-102',
    name: 'Annapurna Student Mess & Tiffin',
    type: 'Mess',
    pricePerMonth: 3400,
    distanceKm: 0.25,
    area: 'Main Gate Lane',
    occupancy: 'Lunch + Dinner Plan',
    availability: 'Available Now',
    verifiedBy: 'Student Council Checked',
    facilities: ['Hygienic Kitchen', 'Veg Menu', 'Sunday Special', 'Tiffin Carry'],
    ownerName: 'Sunita Deshmukh',
    ownerContact: '+91 97654 20931',
    notes: 'Monthly pause credit when travelling home during semester breaks.',
  },
  {
    id: 'stay-103',
    name: 'Cedar Courtyard 2BHK Flat',
    type: 'Flat',
    pricePerMonth: 5800,
    distanceKm: 0.9,
    area: 'Vidya Nagar Sector 2',
    occupancy: 'Per Bed (4 Students)',
    availability: '2 Slots Left',
    verifiedBy: 'Campus X Field Team',
    facilities: ['Wi-Fi', 'Kitchen', 'Parking', 'Balcony'],
    ownerName: 'Prakash Nair',
    ownerContact: '+91 98901 66740',
    notes: 'Zero brokerage for verified college ID holders. Semi-furnished with wardrobes.',
  },
  {
    id: 'stay-104',
    name: 'Meridian Single Study Rooms',
    type: 'Room',
    pricePerMonth: 6500,
    distanceKm: 0.6,
    area: 'Library Road',
    occupancy: 'Single Room',
    availability: 'Available Now',
    verifiedBy: 'Campus X Field Team',
    facilities: ['Wi-Fi', 'AC', 'Study Desk', 'CCTV'],
    ownerName: 'Meera Joshi',
    ownerContact: '+91 94220 78315',
    notes: 'Ideal for final-year placement prep; walking distance to central library.',
  },
  {
    id: 'stay-105',
    name: 'Greenleaf Homestyle Mess',
    type: 'Mess',
    pricePerMonth: 3100,
    distanceKm: 0.5,
    area: 'Hostel Block East',
    occupancy: '3 Meals / Day',
    availability: 'Available Now',
    verifiedBy: 'Student Council Checked',
    facilities: ['Breakfast Included', 'Hygienic Kitchen', 'Flexible Coupons'],
    ownerName: 'Harish Verma',
    ownerContact: '+91 98112 55419',
    notes: 'Rotating weekly menu published every Sunday evening inside Campus X.',
  },
  {
    id: 'stay-106',
    name: 'Oakridge Girls PG',
    type: 'PG',
    pricePerMonth: 7800,
    distanceKm: 0.3,
    area: 'Campus South Avenue',
    occupancy: 'Twin Sharing',
    availability: '2 Slots Left',
    verifiedBy: 'Campus X Field Team',
    facilities: ['Wi-Fi', 'Meals Included', 'AC', 'Laundry', 'Biometric Entry'],
    ownerName: 'Kavita Menon',
    ownerContact: '+91 98450 31892',
    notes: 'Dedicated warden on premises, high-speed fiber for online labs and exams.',
  },
];

export const INITIAL_ISSUES: CampusIssue[] = [
  {
    id: 'CP-408',
    category: 'Wi-Fi',
    title: 'Frequent Wi-Fi disconnects in Computer Lab 3',
    location: 'Academic Block B · Floor 2',
    reportedBy: 'Ananya S. (CSE Sem 5)',
    reportedAt: '2 hours ago',
    status: 'In Progress',
    assignedTo: 'Campus Network Cell',
    upvotes: 19,
    description: 'Access point drops every 15 minutes during lab evaluations, affecting local Git pushes.',
  },
  {
    id: 'CP-405',
    category: 'Classroom',
    title: 'Projector HDMI cable loose in Lecture Hall 204',
    location: 'Main Building · LH-204',
    reportedBy: 'Rohan M. (ECE Sem 3)',
    reportedAt: 'Yesterday',
    status: 'Under Review',
    assignedTo: 'AV Maintenance Desk',
    upvotes: 11,
    description: 'Screen flickers green when connecting laptops; requires replacement HDMI splitter.',
  },
  {
    id: 'CP-399',
    category: 'Library',
    title: 'Power sockets non-functional on Silent Reading Table 4',
    location: 'Central Library · Reading Wing',
    reportedBy: 'Priya K. (ME Sem 7)',
    reportedAt: '3 days ago',
    status: 'Resolved',
    assignedTo: 'Electrical Maintenance',
    upvotes: 24,
    description: 'Replaced damaged 6-port extension bar and tested all laptop charging points.',
  },
  {
    id: 'CP-402',
    category: 'Cleanliness',
    title: 'Water cooler filter service overdue near Canteen Courtyard',
    location: 'Student Plaza · West Cooler',
    reportedBy: 'Devansh P. (IT Sem 5)',
    reportedAt: '1 day ago',
    status: 'Submitted',
    assignedTo: 'Estate & Hygiene Office',
    upvotes: 16,
    description: 'Flow rate is very slow and cooling indicator light has been off since Monday.',
  },
];

export const INITIAL_EXCHANGE_ITEMS: ExchangeItem[] = [
  {
    id: 'EX-21',
    title: 'Casio fx-991CW Scientific Calculator',
    category: 'Calculator',
    condition: 'Like New',
    price: 850,
    originalPrice: 1595,
    seller: 'Siddharth Rao',
    department: 'Mechanical · Final Year',
    status: 'Available',
    postedAt: 'Today',
    notes: 'Used for 2 semesters, includes original hard slide case and manual.',
  },
  {
    id: 'EX-19',
    title: 'Mini Drafter + Drawing Sheet Container',
    category: 'Instruments',
    condition: 'Good',
    price: 420,
    originalPrice: 950,
    seller: 'Neha Deshpande',
    department: 'Civil · Sem 6',
    status: 'Available',
    postedAt: 'Yesterday',
    notes: 'Smooth scale alignment, comes with waterproof telescopic sheet tube.',
  },
  {
    id: 'EX-15',
    title: 'CLRS Introduction to Algorithms (4th Ed.)',
    category: 'Textbooks',
    condition: 'Lightly Used',
    price: 680,
    originalPrice: 1450,
    seller: 'Arjun Malhotra',
    department: 'CSE · Sem 8',
    status: 'Available',
    postedAt: '2 days ago',
    notes: 'Clean pages, zero pen markings, includes printed lab sheet tabs.',
  },
  {
    id: 'EX-12',
    title: 'Cotton Chemistry & Workshop Lab Coat (Size M)',
    category: 'Lab Gear',
    condition: 'Like New',
    price: 250,
    originalPrice: 550,
    seller: 'Tanvi Kulkarni',
    department: 'Biotech · Sem 4',
    status: 'Sold',
    postedAt: '4 days ago',
    notes: 'Freshly laundered, standard campus uniform pocket crest.',
  },
];

export const INITIAL_DRIVES: PlacementDrive[] = [
  {
    id: 'PL-901',
    company: 'Veridian Cloud Systems',
    role: 'Associate Software Engineer',
    ctc: '12.5 LPA',
    type: 'Full-Time',
    minCgpa: 7.5,
    branches: ['CSE', 'IT', 'ECE'],
    deadline: 'Dec 14 · 6:00 PM',
    verifiedBy: 'Training & Placement Cell',
    prepTopics: ['DSA Graphs & DP', 'SQL Joins', 'System Basics'],
  },
  {
    id: 'PL-902',
    company: 'Kinetix Embedded Labs',
    role: 'Firmware & IoT Intern',
    ctc: '45K / mo + PPO',
    type: 'Internship + PPO',
    minCgpa: 7.0,
    branches: ['ECE', 'EE', 'CSE'],
    deadline: 'Dec 16 · 5:00 PM',
    verifiedBy: 'Training & Placement Cell',
    prepTopics: ['C/C++ Pointers', 'RTOS Concepts', 'Microcontrollers'],
  },
  {
    id: 'PL-903',
    company: 'Northstar Analytics',
    role: 'Data Analyst Trainee',
    ctc: '9.2 LPA',
    type: 'Full-Time',
    minCgpa: 6.5,
    branches: ['CSE', 'IT', 'ME', 'CE'],
    deadline: 'Dec 18 · 11:59 PM',
    verifiedBy: 'Training & Placement Cell',
    prepTopics: ['Quantitative Aptitude', 'Python Pandas', 'Case Studies'],
  },
];

export const OFFICIAL_NOTICES: OfficialNotice[] = [
  {
    id: 'NT-88',
    title: 'End-Semester Practical Examination Timetable Published',
    department: 'Controller of Examinations',
    date: 'Dec 07, 2026',
    category: 'Examination',
    summary: 'Batch-wise lab schedules for Semesters 3, 5, and 7 are live. Carry verified student ID and signed journals.',
  },
  {
    id: 'NT-85',
    title: 'Central Library Extended 24-Hour Reading Room Access',
    department: 'Library & Learning Resource Center',
    date: 'Dec 05, 2026',
    category: 'Facilities',
    summary: 'Silent reading wing and quiet study cubicles remain open overnight through December 22.',
  },
  {
    id: 'NT-82',
    title: 'Spring 2027 Academic Calendar & Course Registration Window',
    department: 'Office of the Registrar',
    date: 'Dec 02, 2026',
    category: 'Academic Calendar',
    summary: 'Elective selection opens Jan 04. Check prerequisite eligibility with faculty advisors before locking.',
  },
];

export const CAMPUS_CONTACTS: CampusContact[] = [
  { department: 'Academic Registrar Desk', person: 'Dr. S. Raghavan', extension: 'Ext. 104 · registrar@campus.edu', hours: 'Mon–Fri · 9:30 AM – 5:00 PM' },
  { department: 'Training & Placement Cell', person: 'Prof. M. Gokhale', extension: 'Ext. 218 · tpo@campus.edu', hours: 'Mon–Sat · 10:00 AM – 5:30 PM' },
  { department: 'Chief Hostel Warden', person: 'Prof. R. Tiwari', extension: 'Ext. 305 · warden@campus.edu', hours: 'Daily · 8:00 AM – 8:00 PM' },
  { department: 'Campus Medical & Security', person: '24/7 Control Room', extension: '+91 20 2565 0100 (Emergency)', hours: '24 Hours · All Days' },
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'CM-31',
    topic: 'Senior Guidance',
    title: 'How to prepare for Veridian Cloud technical rounds in 5 days',
    author: 'Ishaan Verma',
    yearBranch: 'CSE · Final Year (Placed)',
    postedAt: '3 hours ago',
    replies: 14,
    summary: 'Sharing the exact OS, DBMS, and medium-level graph patterns asked in last year’s drive plus resume checklist.',
  },
  {
    id: 'CM-28',
    topic: 'Club Event',
    title: 'Robotics & IoT Guild Winter Buildathon — Team Registration Open',
    author: 'Aditi Sharma',
    yearBranch: 'ECE · Club Lead',
    postedAt: 'Yesterday',
    replies: 22,
    summary: '24-hour hardware + software sprint on campus this Saturday. Open to 1st–3rd year students; kits provided.',
  },
  {
    id: 'CM-24',
    topic: 'Peer Help',
    title: 'Anyone commuting from Vidya Nagar Sector 2 for the 8:30 AM lab?',
    author: 'Kabir Joshi',
    yearBranch: 'IT · Sem 3',
    postedAt: 'Yesterday',
    replies: 7,
    summary: 'Looking to coordinate a morning walk/cycle group to Academic Block B.',
  },
];

export const INITIAL_NOTIFICATIONS: DemoNotification[] = [
  {
    id: 'nf-1',
    module: 'CollegePulse',
    message: 'Ticket CP-408 (Computer Lab 3 Wi-Fi) moved to In Progress by Network Cell.',
    time: '18m ago',
    unread: true,
  },
  {
    id: 'nf-2',
    module: 'Placement Hub',
    message: 'Veridian Cloud Systems drive closes Dec 14 at 6:00 PM. You meet CGPA criteria.',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'nf-3',
    module: 'College Hub',
    message: 'End-Semester Practical Examination timetable uploaded by Exam Cell.',
    time: '5h ago',
    unread: false,
  },
];

export const USER_JOURNEY_STEPS = [
  { num: '01', label: 'Login', desc: 'Verify once using official college email or student ID.' },
  { num: '02', label: 'Choose Service', desc: 'Jump directly into Stay & Food, CollegePulse, Exchange, or Placements.' },
  { num: '03', label: 'Search or Submit', desc: 'Apply structured filters or log an issue with category and location.' },
  { num: '04', label: 'View Details', desc: 'Inspect verified amenities, eligibility rules, condition, or ticket owners.' },
  { num: '05', label: 'Take Action', desc: 'Contact property owner, apply to a drive, or reserve a used item.' },
  { num: '06', label: 'Get Updates', desc: 'Receive timely alerts as statuses change or deadlines approach.' },
];

export const WORKFLOW_EXAMPLES = [
  {
    title: 'Accommodation & Mess',
    steps: ['Stay & Food', 'Rent & Distance Filters', 'Verified Listing', 'Contact Owner'],
    outcome: 'Students compare genuine rooms and meal plans in minutes instead of days.',
  },
  {
    title: 'Campus Issue Resolution',
    steps: ['CollegePulse', 'Select Category', 'Location & Notes', 'Track Resolution'],
    outcome: 'Zero lost complaints—every facility ticket stays visible until resolved.',
  },
  {
    title: 'Placement Applications',
    steps: ['Placement Hub', 'Eligibility Filter', 'Verified Drive', 'Apply & Reminder'],
    outcome: 'Students only track roles they qualify for and never miss a cutoff.',
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    layer: '01. Student & Admin Interface',
    role: 'Web & Mobile Access',
    stack: 'React · Responsive Web · Mobile-Ready UI',
    details: 'Intuitive student workflows paired with structured admin triage queues for college departments.',
  },
  {
    layer: '02. Application Layer',
    role: 'Backend & Core APIs',
    stack: 'Node.js / Express · Auth · Business Logic · RBAC',
    details: 'Handles college email verification, role-based permissions, moderation approvals, and eligibility filtering.',
  },
  {
    layer: '03. Data & Services Layer',
    role: 'Unified Campus Database & Integrations',
    stack: 'Structured Records · Campus Maps · Targeted Notifications',
    details: 'Stores Users, Listings, Issues, Marketplace Items, Official Notices, and Placement Drives with audit logs.',
  },
];

export const TRUST_PILLARS = [
  'College email and student ID verification for every account',
  'Role-based permissions separating students, seniors, moderators, and admins',
  'Verified notices and placement drives published only by authorized cells',
  'Moderated student marketplace for approved study and hostel items',
  'Privacy-conscious contact sharing revealed only on explicit student action',
  'Audit records for ticket status updates and administrative changes',
];

export const CAMPUS_BENEFITS = [
  'Saves hours every semester across accommodation, food, and admin errands',
  'Makes off-campus PGs, flats, and mess plans transparent and comparable',
  'Turns scattered complaints into trackable, data-driven campus maintenance',
  'Cuts textbook and equipment costs through trusted peer-to-peer reuse',
  'Ensures official circulars and placement opportunities reach every student',
  'Gives college leadership clear insight into recurring facility bottlenecks',
];

export const FUTURE_SCOPE = [
  'Native Android and iOS companion apps',
  'Real-time room availability and direct slot booking',
  'Interactive campus maps and walking-radius smart discovery',
  'Instant mobile push notifications for urgent alerts',
  'Digital student ID cards and QR-based campus services',
  'Multi-college network expansion across university clusters',
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 1',
    name: 'Core Foundation',
    items: ['Verified Login', 'Unified Home', 'PG / Room / Flat Directory', 'Mess Listings', 'Search & Filters'],
  },
  {
    phase: 'Phase 2',
    name: 'CollegePulse',
    items: ['Issue Reporting', 'Category Routing', 'Live Ticket Status', 'Basic Admin Dashboard'],
  },
  {
    phase: 'Phase 3',
    name: 'Student Exchange',
    items: ['Approved Marketplace', 'Condition & Search', 'Direct Peer Contact', 'Sold Status Toggle'],
  },
  {
    phase: 'Phase 4',
    name: 'College + Placement',
    items: ['Official Notices & Circulars', 'Department Directory', 'Verified Placement Drives', 'Eligibility Matching'],
  },
  {
    phase: 'Phase 5',
    name: 'Scale & Intelligence',
    items: ['Campus Maps', 'Student Reviews', 'Push Notifications', 'Campus Analytics & Multi-College'],
  },
];
