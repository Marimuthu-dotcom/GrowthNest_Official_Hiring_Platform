/**
 * Candidate Portal Demonstration Records (Phase 1)
 */

export const demoCandidateProfile = {
  fullName: 'Aarav Kulkarni',
  email: 'aarav.kulkarni@example.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  headline: 'Frontend Developer · React & Tailwind CSS',
  experienceSummary: '1.5 years building responsive web interfaces and component libraries.',
  profileCompletion: 78,
  links: {
    github: 'https://github.com/example-aarav',
    linkedin: 'https://linkedin.com/in/example-aarav',
    portfolio: 'https://aarav-portfolio.example',
  },
  resume: {
    fileName: 'Aarav_Kulkarni_Resume_2026.pdf',
    fileSize: '412 KB',
    updatedAt: '2026-12-10',
    storageStatus: 'Demo preview — S3 upload deferred to Phase 2',
  },
  skills: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Git', 'REST APIs', 'Figma'],
  education: [
    {
      id: 'edu-1',
      institution: 'National Institute of Technology (Demo University)',
      degree: 'B.Tech in Computer Science',
      period: '2021 – 2025',
      grade: '8.4 CGPA',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'PixelCraft Studio (Demo)',
      role: 'Junior Frontend Engineer',
      period: 'Jun 2025 – Present',
      summary: 'Built accessible dashboard tables, reusable form controls, and responsive marketing pages using React and Tailwind CSS.',
    },
  ],
};

export const demoCandidateApplications = [
  {
    id: 'app-101',
    reference: 'GN-2026-0148',
    jobId: 1,
    jobTitle: 'Junior Frontend Developer (React)',
    department: 'Frontend Development',
    location: 'Bengaluru, India · Hybrid',
    appliedDate: '2026-12-19',
    status: 'Interview Scheduled',
    lastUpdate: 'Technical conversation scheduled for Jan 06, 2027 · 11:00 AM IST',
    timeline: [
      { stage: 'Application submitted', state: 'completed', timestamp: 'Dec 19, 2026 · 10:14 AM', note: 'Application reference GN-2026-0148 recorded (demo).' },
      { stage: 'Under review', state: 'completed', timestamp: 'Dec 21, 2026 · 02:30 PM', note: 'Initial profile review completed by hiring team.' },
      { stage: 'Shortlisted', state: 'completed', timestamp: 'Dec 24, 2026 · 04:05 PM', note: 'Shortlisted for the first technical discussion.' },
      { stage: 'Interview scheduled', state: 'active', timestamp: 'Jan 06, 2027 · 11:00 AM', note: 'Video discussion with Frontend Engineering lead (demo schedule).' },
      { stage: 'Interview completed', state: 'pending', timestamp: null, note: 'Feedback will appear after the interview.' },
      { stage: 'Final decision', state: 'pending', timestamp: null, note: 'Selected or not moving forward — outcome communicated clearly.' },
    ],
  },
  {
    id: 'app-102',
    reference: 'GN-2026-0132',
    jobId: 3,
    jobTitle: 'Full-Stack Software Engineer',
    department: 'Full-Stack Development',
    location: 'Bengaluru, India · Remote',
    appliedDate: '2026-12-14',
    status: 'Under Review',
    lastUpdate: 'Application is currently with the engineering review panel.',
    timeline: [
      { stage: 'Application submitted', state: 'completed', timestamp: 'Dec 14, 2026 · 06:42 PM', note: 'Application reference GN-2026-0132 recorded (demo).' },
      { stage: 'Under review', state: 'active', timestamp: 'Dec 16, 2026 · 09:20 AM', note: 'Portfolio and technical skills are being reviewed.' },
      { stage: 'Shortlisted', state: 'pending', timestamp: null, note: null },
      { stage: 'Interview scheduled', state: 'pending', timestamp: null, note: null },
      { stage: 'Interview completed', state: 'pending', timestamp: null, note: null },
      { stage: 'Final decision', state: 'pending', timestamp: null, note: null },
    ],
  },
  {
    id: 'app-103',
    reference: 'GN-2026-0095',
    jobId: 8,
    jobTitle: 'Associate Data Engineer',
    department: 'Data and AI',
    location: 'Bengaluru, India · Hybrid',
    appliedDate: '2026-11-28',
    status: 'Rejected',
    lastUpdate: 'Thank you for applying. This cycle prioritized SQL pipeline production experience.',
    timeline: [
      { stage: 'Application submitted', state: 'completed', timestamp: 'Nov 28, 2026 · 11:10 AM', note: 'Application reference GN-2026-0095 recorded (demo).' },
      { stage: 'Under review', state: 'completed', timestamp: 'Nov 30, 2026 · 03:45 PM', note: 'Reviewed against core role requirements.' },
      { stage: 'Not moving forward', state: 'terminal', timestamp: 'Dec 04, 2026 · 01:15 PM', note: 'Position filled with closer domain match. You are welcome to explore other GrowthNest roles.' },
    ],
  },
];

export const demoCandidateNotifications = [
  {
    id: 'n-1',
    category: 'Interview',
    title: 'Interview scheduled (demo)',
    message: 'Your discussion for Junior Frontend Developer (React) is set for Jan 06, 2027 at 11:00 AM IST.',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: 'n-2',
    category: 'Application',
    title: 'Application moved to Under Review',
    message: 'Reference GN-2026-0132 (Full-Stack Software Engineer) is now with the review team.',
    timestamp: '1 day ago',
    read: false,
  },
  {
    id: 'n-3',
    category: 'Jobs',
    title: 'New internship role published',
    message: 'UI/UX Design Intern is open for students and recent graduates.',
    timestamp: '3 days ago',
    read: true,
  },
  {
    id: 'n-4',
    category: 'Application',
    title: 'Update on Associate Data Engineer',
    message: 'Feedback is available inside your application timeline (GN-2026-0095).',
    timestamp: '1 week ago',
    read: true,
  },
];

export const demoCandidateConversations = [
  {
    id: 'conv-1',
    participant: 'Neha Verma',
    role: 'Talent Acquisition · GrowthNest (Demo)',
    jobTitle: 'Junior Frontend Developer (React)',
    unread: 1,
    lastTimestamp: '10:42 AM',
    messages: [
      { id: 'm1', sender: 'hr', text: 'Hello Aarav — thank you for your interest in the Junior Frontend Developer role. We enjoyed reviewing your portfolio components.', time: 'Dec 24 · 04:12 PM' },
      { id: 'm2', sender: 'candidate', text: 'Thank you Neha! Looking forward to discussing the role and the team’s frontend architecture.', time: 'Dec 24 · 04:45 PM' },
      { id: 'm3', sender: 'hr', text: 'We have scheduled a 45-minute technical conversation for Jan 06 at 11:00 AM IST. A live video link will be shared once scheduling goes live in Phase 2.', time: 'Today · 10:42 AM' },
    ],
  },
  {
    id: 'conv-2',
    participant: 'Rohan Deshmukh',
    role: 'Recruiting Coordinator · GrowthNest (Demo)',
    jobTitle: 'Full-Stack Software Engineer',
    unread: 0,
    lastTimestamp: 'Dec 16',
    messages: [
      { id: 'm4', sender: 'hr', text: 'Hi Aarav, confirming we received your demo application GN-2026-0132. The hiring manager will review it shortly.', time: 'Dec 16 · 09:30 AM' },
    ],
  },
];

export const demoInterviewPrepTopics = [
  {
    id: 'topic-1',
    role: 'Junior Frontend Developer (React)',
    title: 'React Rendering & Hooks',
    progress: 75,
    questions: [
      'When should you lift state up versus keep it local inside a component?',
      'How do useEffect cleanup functions prevent memory leaks or stale subscriptions?',
      'Explain how React keys affect list reconciliation and DOM identity.',
    ],
    tips: 'Walk through concrete examples from your own UI work rather than reciting abstract definitions.',
  },
  {
    id: 'topic-2',
    role: 'Junior Frontend Developer (React)',
    title: 'CSS Layout, Accessibility & Responsiveness',
    progress: 60,
    questions: [
      'How do you verify WCAG contrast and keyboard focus management on custom modals?',
      'When do you prefer CSS Grid over Flexbox for application layouts?',
      'How would you avoid horizontal overflow on data tables at 375px viewport width?',
    ],
    tips: 'Highlight semantic HTML elements, visible focus indicators, and reduced-motion preferences.',
  },
  {
    id: 'topic-3',
    role: 'Backend Engineer (Python / Flask)',
    title: 'REST API & Relational Modeling',
    progress: 40,
    questions: [
      'Why separate SQLAlchemy ORM models, repositories, and route handlers?',
      'How do unique constraints prevent duplicate job applications under concurrent requests?',
      'How should API responses communicate validation errors safely without exposing internals?',
    ],
    tips: 'Discuss idempotency, indexing strategies, and clear HTTP status codes.',
  },
];
