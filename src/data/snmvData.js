import campusHeroImg from '../assets/images/snmv_campus_hero_1798618033984.jpg';
import campusCourtyardImg from '../assets/images/snmv_campus_courtyard_1798618035869.jpg';
import libraryIasImg from '../assets/images/snmv_library_ias_1798618036910.jpg';
import graduationDayImg from '../assets/images/snmv_graduation_day_1798618037059.jpg';
import culturalFestImg from '../assets/images/snmv_cultural_fest_1798618037413.jpg';
import sportsCampusImg from '../assets/images/snmv_sports_campus_1798618038861.jpg';

export const IMAGES = {
  campusHero: campusHeroImg,
  campusCourtyard: campusCourtyardImg,
  libraryIas: libraryIasImg,
  graduationDay: graduationDayImg,
  culturalFest: culturalFestImg,
  sportsCampus: sportsCampusImg,
};

export const TOP_DISCLOSURES = [
  { label: 'UGC Mandatory Disclosure', href: '#about' },
  { label: 'UGC - UNDERTAKING', href: '#about' },
  { label: 'NAAC', href: '#about' },
  { label: 'IQAC', href: '#why-snmv' },
  { label: 'NIRF', href: '#about' },
  { label: 'ARIIA', href: '#news' },
  { label: 'IIC', href: '#news' },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  {
    label: 'About Us',
    href: '#about',
    dropdown: [
      {
        title: 'About SNMV',
        desc: 'Heritage since 1989 under Coimbatore Welfare Association',
        href: '#about',
      },
      {
        title: 'Approvals & Affiliation',
        desc: 'AICTE approved, Bharathiar University, NAAC A+ Grade',
        href: '#about',
      },
      {
        title: 'Why SNMV',
        desc: 'Convenient timings, scholarships, and IAS Academy',
        href: '#why-snmv',
      },
      {
        title: 'Testimonials',
        desc: 'Voices of our alumni, scholars, and recruiters',
        href: '#testimonials',
      },
    ],
  },
  {
    label: 'Academic',
    href: '#courses',
    dropdown: [
      {
        title: 'UG Programmes',
        desc: '25 undergraduate degrees in Science, IT, Commerce & Arts',
        href: '#courses',
        tab: 'ug',
      },
      {
        title: 'PG Programmes',
        desc: '9 postgraduate degrees including M.Sc DS, MSW & MBA',
        href: '#courses',
        tab: 'pg',
      },
      {
        title: 'Research Programmes',
        desc: '5 Ph.D doctoral programmes across core disciplines',
        href: '#courses',
        tab: 'research',
      },
      {
        title: 'SNMV IAS Academy',
        desc: 'Free civil services coaching and Science Club',
        href: '#why-snmv',
      },
    ],
  },
  {
    label: 'Life@SNMV',
    href: '#news',
    dropdown: [
      {
        title: 'Latest News & Updates',
        desc: 'Convocations, fests, workshops, and campus milestones',
        href: '#news',
      },
      {
        title: 'Campus Celebrations',
        desc: 'Regalia, SWAJITH, Samriddhi, and Republic Day',
        href: '#social',
      },
      {
        title: 'Sports & Physical Education',
        desc: 'Annual Sports Day and Interschool Sports Fest',
        href: '#media',
      },
      {
        title: 'Hostel & Facilities',
        desc: 'Serene 50-acre residential campus at Malumachampatti',
        href: '#about',
      },
    ],
  },
  {
    label: 'Placement',
    href: '#recruiters',
    dropdown: [
      {
        title: 'Our Top Recruiters',
        desc: 'Leading IT, banking, consulting, and core employers',
        href: '#recruiters',
      },
      {
        title: 'Scholarships & ISR Scheme',
        desc: 'Merit, sports, and need-based student support',
        href: '#why-snmv',
      },
      {
        title: 'Career & Entrepreneurship',
        desc: 'EDP sessions and problem-solution fit workshops',
        href: '#news',
      },
    ],
  },
  { label: 'MBA', href: '#courses', tab: 'pg' },
  { label: 'Contact Us', href: '#contact' },
];

export const ABOUT_STATS = [
  { value: '1989', label: 'Established Year' },
  { value: '50 Acres', label: 'Serene Campus' },
  { value: '3,231', label: 'Students Enrolled' },
  { value: '147', label: 'Teaching Faculty' },
  { value: '100', label: 'Non-Teaching Staff' },
  { value: '14', label: 'UGC Value Courses' },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'ADMISSIONS OPEN · UG · PG · MBA · PH.D.',
    title: 'Shape Your Future with Value-Based Education',
    subtitle: 'Learn · Lead · Innovate · Excel — Autonomous · Promoted by Coimbatore Welfare Association',
    ctaLabel: 'Explore Programmes',
    ctaTarget: '#courses',
    nextLabel: '50 Acres of Serene Heritage',
    image: campusHeroImg,
    imagePosition: 'object-center',
  },
  {
    id: 'slide-2',
    kicker: 'ESTABLISHED 1989 · MALUMACHAMPATTI, COIMBATORE',
    title: 'Excellence in Higher Education Across 50 Acres',
    subtitle: 'Affiliated to Bharathiar University · AICTE Approved · NAAC “A+” Grade',
    ctaLabel: 'Discover Our Campus',
    ctaTarget: '#about',
    nextLabel: 'SNMV IAS Academy & Science Club',
    image: campusCourtyardImg,
    imagePosition: 'object-center',
  },
  {
    id: 'slide-3',
    kicker: 'SHRI NEHRU MAHA VIDYALAYA IAS ACADEMY',
    title: 'Free Coaching & Dedicated Science Club',
    subtitle: 'Convenient college hours from 8.30 a.m. to 1.30 p.m. for holistic growth',
    ctaLabel: 'Why Choose SNMV',
    ctaTarget: '#why-snmv',
    nextLabel: '34th Graduation Day Highlights',
    image: libraryIasImg,
    imagePosition: 'object-bottom',
  },
  {
    id: 'slide-4',
    kicker: 'CONVOCATION · 12-12-2026',
    title: 'Celebrating 34th Graduation Day & Achievers',
    subtitle: '3,231 students mentored by 147 teaching faculty and 100 non-teaching staff',
    ctaLabel: 'View News & Updates',
    ctaTarget: '#news',
    nextLabel: 'Regalia 2026 Cultural Fest',
    image: graduationDayImg,
    imagePosition: 'object-left',
  },
  {
    id: 'slide-5',
    kicker: 'LIFE @ SNMV · CULTURE & ATHLETICS',
    title: 'Vibrant Campus Life, Fests & Sports Spirit',
    subtitle: 'Regalia 2026, SWAJITH 2026, Samriddhi, and Interschool Sports Fest',
    ctaLabel: 'Explore Life@SNMV',
    ctaTarget: '#social',
    nextLabel: 'Shape Your Future at SNMV',
    image: culturalFestImg,
    imagePosition: 'object-left',
  },
];

export const PLUM_STATS = [
  { id: 'students', value: 3231, suffix: '+', label: 'Enrolled Students', icon: 'graduation' },
  { id: 'programmes', value: 39, suffix: '+', label: 'Programmes (UG | PG | Ph.D.)', icon: 'book' },
  { id: 'faculty', value: 147, suffix: '', label: 'Teaching Faculty Members', icon: 'users' },
  { id: 'campus', value: 50, suffix: ' Acres', label: 'Serene Green Campus', icon: 'building' },
  { id: 'ugc', value: 14, suffix: '', label: 'UGC Value Addition Courses', icon: 'award' },
];

export const NEWSROOM_CARDS = [
  {
    id: 'nr-1',
    date: '12 DEC 2026',
    title: '34th Graduation Day Celebrations at SNMV Campus',
    excerpt:
      'Shri Nehru Maha Vidyalaya honours graduating cohorts across UG, PG, MBA, and Ph.D research disciplines at Malumachampatti.',
    image: graduationDayImg,
    imagePosition: 'object-left',
  },
  {
    id: 'nr-2',
    date: '01 JUL 2026',
    title: 'SWAJITH 2026 — Annual Campus Conclave & Innovation Meet',
    excerpt:
      'Students showcase academic projects, leadership initiatives, and entrepreneurship ideas with industry mentors.',
    image: campusCourtyardImg,
    imagePosition: 'object-center',
  },
  {
    id: 'nr-3',
    date: '13 MAR 2026',
    title: 'Sports Day 2025-26 & International Women’s Day',
    excerpt:
      'Athletic excellence and inclusive campus spirit took center stage across track finals and commemorative sessions.',
    image: sportsCampusImg,
    imagePosition: 'object-center',
  },
  {
    id: 'nr-4',
    date: '26 FEB 2026',
    title: 'Regalia 2026 – An Intercollegiate Cultural Fest',
    excerpt:
      'Hundreds of students from colleges across Coimbatore gathered for music, dance, fine arts, and stage performances.',
    image: culturalFestImg,
    imagePosition: 'object-left',
  },
  {
    id: 'nr-5',
    date: '16 FEB 2026',
    title: 'SAMRIDDHI 2026 & SNMV CHATHANTRA Highlights',
    excerpt:
      'Management, commerce, and computing departments delivered hands-on problem solving and competitive events.',
    image: libraryIasImg,
    imagePosition: 'object-bottom',
  },
  {
    id: 'nr-6',
    date: '21 AUG 2025',
    title: 'Inauguration of 32nd MBA Batch & World Entrepreneurs Day',
    excerpt:
      'Welcoming the incoming postgraduate management cohort with Entrepreneurship Development Program workshops.',
    image: campusHeroImg,
    imagePosition: 'object-center',
  },
];

export const COURSES_DATA = {
  ug: {
    label: 'UG Programmes',
    groups: [
      {
        title: 'Science, Computing & Technology',
        items: [
          'B.Sc (DCFS)',
          'B.Sc (AIML)',
          'B.Sc (AIDS)',
          'B.Sc (CS with DA)',
          'B.Sc (CT)',
          'B.Sc (CS)',
          'B.Sc (IT)',
          'B.C.A',
          'B.Sc (BT)',
          'B.Sc (MB)',
          'B.Sc (Chemistry)',
          'B.Sc (Maths C.A)',
          'B.Sc (Physics)',
        ],
      },
      {
        title: 'Arts, Commerce & Management',
        items: [
          'B.A (English)',
          'B.B.A',
          'B.B.A (Aviation Management)',
          'B.Com',
          'B.Com (CA)',
          'B.Com (CS)',
          'B.Com (BI)',
          'B.Com (ECom)',
          'B.Com (Finance)',
          'B.Com (FinTech)',
          'B.Com (IT)',
          'B.Com (PA)',
        ],
      },
    ],
  },
  pg: {
    label: 'PG Programmes',
    groups: [
      {
        title: 'Postgraduate Degrees',
        items: [
          'M.Sc (CS)',
          'M.Sc (Biotechnology)',
          'M.Sc Data Science (DS)',
          'M.Sc (Microbiology)',
          'M.S.W',
          'M.A English',
          'M.Com',
          'M.Com (CA)',
          'M.B.A',
        ],
      },
    ],
  },
  research: {
    label: 'Research Programmes',
    groups: [
      {
        title: 'Doctoral (Ph.D) Programmes',
        items: [
          'Ph.D Computer Science',
          'Ph.D Commerce',
          'Ph.D Social Work',
          'Ph.D Biotechnology',
          'Ph.D Microbiology',
        ],
      },
    ],
  },
};

export const ALL_COURSE_OPTIONS = [
  ...COURSES_DATA.ug.groups.flatMap((g) => g.items),
  ...COURSES_DATA.pg.groups.flatMap((g) => g.items),
  ...COURSES_DATA.research.groups.flatMap((g) => g.items),
];

export const WHY_SNMV_ITEMS = [
  {
    index: '01',
    title: 'Convenient time',
    subtitle: 'College Timing 8.30 a.m. to 1.30 p.m.',
    description:
      'Morning academic hours give students balanced afternoons for internships, skill-building certifications, competitive exam preparation, sports training, and personal projects.',
  },
  {
    index: '02',
    title: 'Scholarship',
    subtitle: 'Merit Scholarship, Sports Scholarship and ISR Scheme for Needy Students',
    description:
      'Recognising academic excellence, athletic distinction, and financial need so that deserving scholars thrive without barriers throughout their degree journey.',
  },
  {
    index: '03',
    title: 'Shri Nehru Maha Vidyalaya IAS Academy',
    subtitle: 'Free Coaching and Science Club',
    description:
      'Dedicated campus guidance offering free civil services coaching alongside an active Science Club to foster analytical inquiry and public-service leadership.',
  },
];

export const NEWS_ITEMS = [
  {
    id: 'grad-34',
    date: '12-12-2026',
    title: '34th Graduation Day',
    category: 'Convocation',
    featured: true,
    summary:
      'Celebrating the graduating cohorts of UG, PG, MBA, and Research scholars in the serene 50-acre Malumachampatti campus.',
  },
  {
    id: 'swajith-2026',
    date: '01-07-2026',
    title: 'SWAJITH 2026',
    category: 'Campus Event',
  },
  {
    id: 'sports-day-2526',
    date: '13-03-2026',
    title: 'Sports Day 2025-26',
    category: 'Sports',
  },
  {
    id: 'womens-day-2026',
    date: '13-03-2026',
    title: 'International Women’s Day',
    category: 'Celebration',
  },
  {
    id: 'quake-arena-2026',
    date: '27-02-2026',
    title: 'Quake Arena 2026',
    category: 'Intercollegiate',
  },
  {
    id: 'regalia-2026-fest',
    date: '26-02-2026',
    title: 'Regalia 2026 – An Intercollegiate Cultural Fest',
    category: 'Cultural',
  },
  {
    id: 'regalia-2026',
    date: '26-02-2026',
    title: 'Regalia 2026',
    category: 'Cultural',
  },
  {
    id: 'samriddhi-2026',
    date: '16-02-2026',
    title: 'SAMRIDDHI 2026',
    category: 'Management',
  },
  {
    id: 'chathantra-2026',
    date: '03-02-2026',
    title: 'SNMV CHATHANTRA',
    category: 'Department Event',
  },
  {
    id: 'republic-day-77',
    date: '26-01-2026',
    title: '77th Republic Day',
    category: 'Celebration',
  },
  {
    id: 'vettrippadigal-2025',
    date: '05-12-2025',
    title: 'Vettrippadigal 2025',
    category: 'Academic',
  },
  {
    id: 'interschool-sports-2025',
    date: '27-11-2025',
    title: 'Interschool Sports Fest – 2025',
    category: 'Sports',
  },
  {
    id: 'constitution-day-76',
    date: '26-11-2025',
    title: '76th Indian Constitution Day',
    category: 'Celebration',
  },
  {
    id: 'mental-health-2025',
    date: '18-11-2025',
    title: 'Programme on ‘Mental Health & Menstrual Hygiene’',
    category: 'Wellness',
  },
  {
    id: 'problem-solution-fit',
    date: '18-11-2025',
    title: 'Session on ‘Achieving Problem Solution Fit’',
    category: 'IIC',
  },
  {
    id: 'grad-33',
    date: '08-11-2025',
    title: '33rd Graduation Day',
    category: 'Convocation',
  },
  {
    id: 'mba-32-batch',
    date: '21-08-2025',
    title: 'Inauguration of 32nd MBA Batch',
    category: 'MBA',
  },
  {
    id: 'world-entrepreneurs-day',
    date: '21-08-2025',
    title: 'World Entrepreneurs Day',
    category: 'Entrepreneurship',
  },
  {
    id: 'craft-elegance',
    date: '13-08-2025',
    title: 'Hands on training on Craft Your Own Elegance',
    category: 'Workshop',
  },
  {
    id: 'edp-2025',
    date: '26-07-2025',
    title: 'Entrepreneurship Development Program',
    category: 'Entrepreneurship',
  },
];

export const ANNOUNCEMENTS = [
  {
    date: '12-12-2026',
    label: 'Upcoming Event',
    title: '34th Graduation Day',
    detail:
      'Graduating students across UG, PG, MBA, and Ph.D programmes are invited to confirm registration details with the college office.',
  },
  {
    date: 'Academic Year 2026–27',
    label: 'Admissions',
    title: 'Admissions Open — UG, PG, MBA & Ph.D',
    detail:
      'Enquiries open for 25 UG, 9 PG, and 5 Research programmes. Merit, Sports Scholarships, and ISR Scheme available for needy students.',
  },
  {
    date: '01-07-2026',
    label: 'Campus Notice',
    title: 'SWAJITH 2026 & IAS Academy Free Coaching',
    detail:
      'Registrations open for students joining the Shri Nehru Maha Vidyalaya IAS Academy and Science Club for the new academic session.',
  },
];

export const SOCIAL_POSTS = [
  {
    id: 'ig-1',
    title: '50-Acre Green Campus Morning',
    handle: '@snmvcollege',
    caption: 'Golden hour over Malumachampatti',
    image: campusHeroImg,
    imagePosition: 'object-center',
  },
  {
    id: 'ig-2',
    title: '34th Graduation Day Highlights',
    handle: '@snmvcollege',
    caption: 'Proud moments of scholarly excellence',
    image: graduationDayImg,
    imagePosition: 'object-left',
  },
  {
    id: 'ig-3',
    title: 'Regalia 2026 Cultural Fest',
    handle: '@snmvcollege',
    caption: 'Intercollegiate rhythm & stagecraft',
    image: culturalFestImg,
    imagePosition: 'object-left',
  },
  {
    id: 'ig-4',
    title: 'Sports Day 2025–26 Track Finals',
    handle: '@snmvcollege',
    caption: 'Spirit, discipline, and endurance',
    image: sportsCampusImg,
    imagePosition: 'object-center',
  },
  {
    id: 'ig-5',
    title: 'Campus Colonnade & Courtyard',
    handle: '@snmvcollege',
    caption: 'Quiet paths between morning lectures',
    image: campusCourtyardImg,
    imagePosition: 'object-center',
  },
  {
    id: 'ig-6',
    title: 'IAS Academy Reading Hall',
    handle: '@snmvcollege',
    caption: 'Free coaching & Science Club study',
    image: libraryIasImg,
    imagePosition: 'object-bottom',
  },
  {
    id: 'ig-7',
    title: 'SAMRIDDHI 2026',
    handle: '@snmvcollege',
    caption: 'Commerce & Management meet',
    tone: 'navy',
  },
  {
    id: 'ig-8',
    title: '77th Republic Day',
    handle: '@snmvcollege',
    caption: 'Values, heritage & service to humanity',
    tone: 'gold',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'The 8.30 a.m. to 1.30 p.m. schedule and supportive faculty allowed me to complete industry certifications in Data Science while preparing for campus placements. Today I lead analytics workflows with confidence.',
    name: 'Karthikeyan Sundaram',
    role: 'B.Sc (CS with DA) Alumnus',
    org: 'Batch of 2024',
  },
  {
    quote:
      'SNMV’s serene campus environment and the free IAS Academy guidance gave me the discipline to clear competitive examinations. The college genuinely stands by value-based holistic development.',
    name: 'Priyadharshini Raman',
    role: 'B.A (English) Alumna',
    org: 'Batch of 2023',
  },
  {
    quote:
      'We consistently find SNMV graduates well-grounded in fundamentals, articulate during interviews, and adaptable from day one. Their MBA and B.Com (CA) cohorts stand out every recruitment season.',
    name: 'Aravind Narayanan',
    role: 'Campus Recruitment Lead',
    org: 'Coimbatore IT & Services Partner',
  },
  {
    quote:
      'Receiving the Sports Scholarship at SNMV let me compete at university-level athletics without compromising my B.Com (Finance) coursework. I will always be grateful to the management and CWA.',
    name: 'Meenakshi Velmurugan',
    role: 'B.Com (Finance) Scholar',
    org: 'Inter-University Athletics Medalist',
  },
  {
    quote:
      'The Entrepreneurship Development Program and IIC sessions helped me validate my first business prototype while still pursuing my M.B.A at Shri Nehru Maha Vidyalaya.',
    name: 'Sathish Kumar M.',
    role: 'M.B.A Graduate',
    org: '31st MBA Batch',
  },
  {
    quote:
      'Faculty mentorship in the Department of Biotechnology gave me strong laboratory training and encouraged me to present research papers early in my postgraduate studies.',
    name: 'Divya Bharathi S.',
    role: 'M.Sc (Biotechnology) Alumna',
    org: 'Research Scholar',
  },
];

export const RECRUITERS = [
  'TCS',
  'Infosys',
  'Wipro',
  'Cognizant',
  'HCLTech',
  'Capgemini',
  'Zoho',
  'Accenture',
  'Tech Mahindra',
  'IBM',
  'Deloitte',
  'LTIMindtree',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra',
  'Federal Bank',
  'Sutherland',
  'Amazon',
  'Flipkart',
  'TVS Group',
  'L&T',
  'Bosch',
  'Ashok Leyland',
];

export const RECRUITER_CATEGORIES = [
  'All Partners',
  'IT & Tech',
  'Banking & Finance',
  'Consulting & Core',
];

export const RECRUITER_DIRECTORY = [
  { name: 'TCS', category: 'IT & Tech', subtitle: 'Tata Consultancy Services', accent: '#1F4E9E' },
  { name: 'Infosys', category: 'IT & Tech', subtitle: 'Global IT Consulting', accent: '#007CC3' },
  { name: 'Wipro', category: 'IT & Tech', subtitle: 'Technology Services', accent: '#3F1D72' },
  { name: 'Cognizant', category: 'IT & Tech', subtitle: 'Digital & IT Solutions', accent: '#1A4CA1' },
  { name: 'HCLTech', category: 'IT & Tech', subtitle: 'Supercharging Progress', accent: '#0066B3' },
  { name: 'Capgemini', category: 'IT & Tech', subtitle: 'Engineering & IT', accent: '#0070AD' },
  { name: 'Zoho', category: 'IT & Tech', subtitle: 'Cloud Software Suite', accent: '#E42527' },
  { name: 'Accenture', category: 'IT & Tech', subtitle: 'Strategy & Technology', accent: '#7500C0' },
  { name: 'Tech Mahindra', category: 'IT & Tech', subtitle: 'Connected World', accent: '#C41230' },
  { name: 'IBM', category: 'IT & Tech', subtitle: 'Enterprise Cloud & AI', accent: '#0F62FE' },
  { name: 'LTIMindtree', category: 'IT & Tech', subtitle: 'IT Consulting', accent: '#002F6C' },
  { name: 'Sutherland', category: 'IT & Tech', subtitle: 'Digital Transformation', accent: '#D81B60' },
  { name: 'HDFC Bank', category: 'Banking & Finance', subtitle: 'Private Sector Banking', accent: '#004C8F' },
  { name: 'ICICI Bank', category: 'Banking & Finance', subtitle: 'Financial Services', accent: '#B02A30' },
  { name: 'Axis Bank', category: 'Banking & Finance', subtitle: 'Retail & Corporate', accent: '#97144D' },
  { name: 'Kotak Mahindra', category: 'Banking & Finance', subtitle: 'Banking & Wealth', accent: '#ED1C24' },
  { name: 'Federal Bank', category: 'Banking & Finance', subtitle: 'Banking Partner', accent: '#004B8D' },
  { name: 'Deloitte', category: 'Consulting & Core', subtitle: 'Audit & Advisory', accent: '#86BC25' },
  { name: 'Amazon', category: 'Consulting & Core', subtitle: 'Global Commerce & Cloud', accent: '#FF9900' },
  { name: 'Flipkart', category: 'Consulting & Core', subtitle: 'E-Commerce Leader', accent: '#2874F0' },
  { name: 'TVS Group', category: 'Consulting & Core', subtitle: 'Mobility & Manufacturing', accent: '#003B71' },
  { name: 'L&T', category: 'Consulting & Core', subtitle: 'Larsen & Toubro', accent: '#004990' },
  { name: 'Bosch', category: 'Consulting & Core', subtitle: 'Engineering & Mobility', accent: '#EA0016' },
  { name: 'Ashok Leyland', category: 'Consulting & Core', subtitle: 'Commercial Vehicles', accent: '#005696' },
];

export const MEDIA_ITEMS = [
  {
    id: 'media-1',
    date: '12-12-2026',
    title: '34th Graduation Day at SNMV Auditorium',
    source: 'Campus Chronicle',
    image: graduationDayImg,
    imagePosition: 'object-left',
  },
  {
    id: 'media-2',
    date: '26-02-2026',
    title: 'Regalia 2026 — Intercollegiate Cultural Fest Draws Wide Participation',
    source: 'Coimbatore Press',
    image: culturalFestImg,
    imagePosition: 'object-left',
  },
  {
    id: 'media-3',
    date: '13-03-2026',
    title: 'Annual Sports Day 2025–26 Celebrates Athletic Excellence',
    source: 'Sports Digest',
    image: sportsCampusImg,
    imagePosition: 'object-center',
  },
  {
    id: 'media-4',
    date: '21-08-2025',
    title: 'Inauguration of 32nd MBA Batch & World Entrepreneurs Day',
    source: 'Education Today',
    image: campusCourtyardImg,
    imagePosition: 'object-center',
  },
  {
    id: 'media-5',
    date: '18-11-2025',
    title: 'Session on Achieving Problem Solution Fit & Wellness Programme',
    source: 'SNMV IIC Bulletin',
    image: libraryIasImg,
    imagePosition: 'object-bottom',
  },
  {
    id: 'media-6',
    date: '05-12-2025',
    title: 'Vettrippadigal 2025 Honours Student Achievers',
    source: 'Regional News',
    image: campusHeroImg,
    imagePosition: 'object-center',
  },
];

export const CONTACT_INFO = {
  addressLine1: 'Shri Gambhirmal Bafna Nagar,',
  addressLine2: 'Malumachampatti,',
  addressLine3: 'Coimbatore – 641050.',
  phones: ['9842203080', '9524455311'],
  admissionPhones: ['98422 03080', '95244 55311', '95244 55611'],
  email: 'response@snmv.ac.in',
  quickLinks: [
    { label: 'UG Programmes', href: '#courses', tab: 'ug' },
    { label: 'PG Programmes', href: '#courses', tab: 'pg' },
    { label: 'Career', href: '#news' },
    { label: 'Scholarship Details', href: '#why-snmv' },
    { label: 'Placement', href: '#recruiters' },
  ],
  helpLinks: [
    { label: 'Facilities', href: '#about' },
    { label: 'Celebrations', href: '#social' },
    { label: 'Physical Education', href: '#media' },
    { label: 'Hostel', href: '#about' },
  ],
};
