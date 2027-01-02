import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layout,
  Server,
  Layers,
  PenTool,
  Database,
  Cloud,
  CheckSquare,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flag,
  MapPin
  
} from 'lucide-react';
import React from "../../assets/images/React.png";
import Nodejs from "../../assets/images/Nodejs.png";
import SystemDesign from "../../assets/images/SystemDesign.png";
import PostgreSQL from "../../assets/images/PostgreSQL.png";
import Tailwindcss from "../../assets/images/Tailwindcss.png";
import cloud from "../../assets/images/cloud.png";
import UI from "../../assets/images/UI.png";
import brandConfig from '../../config/brandConfig';
import Button from '../../components/common/Button';
import SafeImage from '../../components/common/SafeImage';
import JobCard from '../../components/jobs/JobCard';
import { fetchJobs } from '../../services/jobService';
import { fetchDepartments } from '../../services/departmentService';
import { runHeroReveal, runScrollReveals } from '../../animations/scrollAnimations';

const departmentIcons = {
  'software-engineering': Code2,
  'frontend-development': Layout,
  'backend-development': Server,
  'full-stack-development': Layers,
  'ui-ux-design': PenTool,
  'data-and-ai': Database,
  'cloud-and-devops': Cloud,
  'quality-assurance': CheckSquare,
  internships: GraduationCap,
};

const stageExtras = [
  {
    milestone: 'Exploration',
    highlights: [
      'Curated openings updated across active teams',
      'Transparent skill prerequisites and role scope',
      'Direct, single-page application flow with no intermediaries',
    ],
  },
  {
    milestone: 'Application',
    highlights: [
      'Share your profile, skills, and portfolio links',
      'Fast manual submission with instant confirmation',
      'Zero redundant multi-page forms',
    ],
  },
  {
    milestone: 'Evaluation',
    highlights: [
      'Every submission is reviewed thoughtfully by our HR team',
      'Assessed against the core role scope and fundamentals',
      'Fair, structured evaluation for every applicant',
    ],
  },
  {
    milestone: 'Shortlisting',
    highlights: [
      'Aligned candidates receive clear next-step emails',
      'Transparent expectations before every round',
      'Scheduled directly around your availability',
    ],
  },
  {
    milestone: 'Conversations',
    highlights: [
      'Direct technical and collaborative discussions',
      'Meet the engineers and designers you will work with',
      'Two-way conversation to answer all your questions',
    ],
  },
  {
    milestone: 'Decision',
    highlights: [
      'Clear, timely communication after final rounds',
      'Complete offer breakdown and role expectations',
      'Respectful loop closure for every candidate',
    ],
  },
  {
    milestone: 'Onboarding',
    highlights: [
      'Guided ramp-up with dedicated team mentors',
      'Clear documentation and environment setup',
      'Hands-on product ownership from week one',
    ],
  },
];

// Coordinates on a 520 x 440 SVG canvas for the winding 7-stop route
const routeStops = [
  { x: 110, y: 55, labelSide: 'right' },  // 01 Discover opportunities
  { x: 390, y: 115, labelSide: 'left' },  // 02 Submit an application
  { x: 120, y: 195, labelSide: 'right' }, // 03 Application review
  { x: 400, y: 265, labelSide: 'left' },  // 04 Shortlisting
  { x: 130, y: 345, labelSide: 'right' }, // 05 Interview conversations
  { x: 260, y: 395, labelSide: 'top' },   // 06 Final decision
  { x: 420, y: 395, labelSide: 'top' },   // 07 Onboarding
];

const routePathD =
  'M 110 55 C 260 55, 390 55, 390 115 C 390 175, 120 135, 120 195 C 120 255, 400 205, 400 265 C 400 325, 130 285, 130 345 C 130 395, 200 395, 260 395 L 420 395';

const hiringStages = [
  { step: '01', title: 'Discover opportunities', detail: 'Browse open software, design, data, and internship roles tailored to your interests.' },
  { step: '02', title: 'Submit an application', detail: 'Complete a clear single-page application with your profile, skills, and portfolio links.' },
  { step: '03', title: 'Application review', detail: 'Our hiring team evaluates every submission thoughtfully against the core role scope.' },
  { step: '04', title: 'Shortlisting', detail: 'Aligned candidates are invited forward with transparent next steps and expectations.' },
  { step: '05', title: 'Interview conversations', detail: 'Meet future teammates for structured technical and collaborative discussions.' },
  { step: '06', title: 'Final decision', detail: 'Clear, timely communication whether we are extending an offer or closing the loop.' },
  { step: '07', title: 'Onboarding', detail: 'Guided ramp-up with mentors, documentation, and hands-on product ownership.' },
];

const experienceTracks = [
  {
    id: 'Fresher',
    title: 'Fresh Graduates',
    subtitle: '0–2 years',
    description: 'Start strong with structured mentorship, real code reviews, and production frontend, backend, or data assignments.',
    cta: 'View fresher roles',
  },
  {
    id: 'Experienced',
    title: 'Experienced Professionals',
    subtitle: '2+ years',
    description: 'Own architecture end-to-end, guide technical trade-offs, and collaborate closely across engineering and design.',
    cta: 'View experienced roles',
  },
  {
    id: 'Intern',
    title: 'Internships',
    subtitle: 'Students & final year',
    description: 'A focused learning track designed to bridge academic fundamentals with modern full-stack software delivery.',
    cta: 'View internship roles',
  },
];

const skillLogos = {
  react: {
    label: 'React',
    bg: 'bg-sky-50 border-sky-200/80',
    image: React
  },
  node: {
    label: 'Node.js',
    bg: 'bg-emerald-50 border-emerald-200/80',
    image: Nodejs
  },
  system: {
    label: 'System Design',
    bg: 'bg-blue-50 border-blue-200/80',
    image: SystemDesign
  },
  postgres: {
    label: 'PostgreSQL',
    bg: 'bg-indigo-50 border-indigo-200/80',
    image: PostgreSQL
  },
  api: {
    label: 'APIs',
    bg: 'bg-teal-50 border-teal-200/80',
    image: SystemDesign
  },
  tailwind: {
    label: 'Tailwind CSS',
    bg: 'bg-cyan-50 border-cyan-200/80',
    image: Tailwindcss
  },
  cloud: {
    label: 'Cloud & DevOps',
    bg: 'bg-sky-50 border-sky-200/80',
    image: cloud
  },
  design: {
    label: 'UI/UX Design',
    bg: 'bg-amber-50 border-amber-200/80',
    image: UI
  },
  qa: {
    label: 'Quality Assurance',
    bg: 'bg-emerald-50 border-emerald-200/80',
    image: cloud
  },
};

// Optional enrichment per department slug (falls back gracefully for any dept)
const departmentMeta = {
  'software-engineering': {
    roleType: 'Full-Time & Internship',
    badgeLabel: 'Full-Time',
    summary: 'Build scalable core infrastructure, reliable APIs, and distributed backend services that power the GrowthNest platform.',
    skills: ['react', 'node', 'system', 'postgres', 'api'],
    responsibilities: [
      'Design and optimize high-throughput distributed systems',
      'Lead code quality, testing practices, and API specifications',
      'Mentor engineering peers and contribute to architecture',
    ],
  },
  'frontend-development': {
    roleType: 'Full-Time & Internship',
    badgeLabel: 'Full-Time',
    summary: 'Craft responsive web interfaces, reusable design systems, and smooth interactive user experiences.',
    skills: ['react', 'tailwind', 'design', 'api'],
    responsibilities: [
      'Build accessible, high-performance React components',
      'Collaborate closely with designers on interaction polish',
      'Maintain clean state architecture and UI consistency',
    ],
  },
  'backend-development': {
    roleType: 'Full-Time',
    badgeLabel: 'Full-Time',
    summary: 'Architect dependable APIs, relational data models, and scalable service integrations.',
    skills: ['node', 'postgres', 'api', 'system', 'cloud'],
    responsibilities: [
      'Design RESTful APIs and secure authentication flows',
      'Optimize database schemas and query performance',
      'Ensure observability, uptime, and error resilience',
    ],
  },
  'full-stack-development': {
    roleType: 'Full-Time & Internship',
    badgeLabel: 'Full-Time',
    summary: 'Own features end-to-end across modern client applications, APIs, and relational databases.',
    skills: ['react', 'node', 'tailwind', 'postgres', 'api'],
    responsibilities: [
      'Ship complete product flows from UI to database',
      'Write maintainable full-stack tests and documentation',
      'Partner with product leads on technical scoping',
    ],
  },
  'ui-ux-design': {
    roleType: 'Full-Time & Internship',
    badgeLabel: 'Design',
    summary: 'Shape intuitive product workflows, visual systems, and human-centered interfaces across portals.',
    skills: ['design', 'tailwind', 'react'],
    responsibilities: [
      'Create wireframes, prototypes, and high-fidelity UI specs',
      'Conduct usability reviews and iterate on user feedback',
      'Evolve the GrowthNest design token library',
    ],
  },
  'data-and-ai': {
    roleType: 'Full-Time',
    badgeLabel: 'Data & AI',
    summary: 'Develop clean data pipelines, analytics foundations, and applied machine learning workflows.',
    skills: ['postgres', 'system', 'api', 'cloud'],
    responsibilities: [
      'Structure reliable data ingestion and reporting models',
      'Support analytics dashboards with accurate metrics',
      'Evaluate practical AI features for hiring workflows',
    ],
  },
  'cloud-and-devops': {
    roleType: 'Full-Time',
    badgeLabel: 'Infra',
    summary: 'Automate CI/CD pipelines, manage cloud infrastructure, and uphold deployment reliability.',
    skills: ['cloud', 'system', 'node', 'api'],
    responsibilities: [
      'Maintain automated build, test, and release pipelines',
      'Monitor application health, logs, and latency',
      'Strengthen security and environment reproducibility',
    ],
  },
  'quality-assurance': {
    roleType: 'Full-Time & Internship',
    badgeLabel: 'QA',
    summary: 'Protect release quality through automated test suites, regression coverage, and edge-case analysis.',
    skills: ['qa', 'api', 'react', 'system'],
    responsibilities: [
      'Design and execute automated end-to-end test plans',
      'Catch usability and functional regressions pre-release',
      'Document reproducible bug reports and verification steps',
    ],
  },
  internships: {
    roleType: 'Internship',
    badgeLabel: 'Student Track',
    summary: 'Structured mentorship tracks for students and fresh graduates entering real software engineering teams.',
    skills: ['react', 'node', 'tailwind', 'postgres', 'api'],
    responsibilities: [
      'Contribute to live features with guided code reviews',
      'Learn production Git, testing, and deployment workflows',
      'Pair directly with mentors on career readiness',
    ],
  },
};

function DepartmentBookShowcase({ departments, onExplore }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fallingPage, setFallingPage] = useState(null); // { index, direction }
  const [isDropping, setIsDropping] = useState(false);

  const total = departments.length;
  if (!total) return null;

  const activeDept = departments[activeIndex];
  const ActiveIcon = departmentIcons[activeDept.slug] || Code2;
  const meta = departmentMeta[activeDept.slug] || {
    roleType: 'Full-Time & Internship',
    badgeLabel: 'Open',
    summary: activeDept.description,
    skills: ['react', 'node', 'postgres', 'api'],
    responsibilities: [
      'Collaborate across engineering and product teams',
      'Maintain clean, reliable, and well-tested deliverables',
      'Contribute to continuous platform improvement',
    ],
  };

  const triggerDrop = (nextIndex, direction) => {
    if (fallingPage || total <= 1 || nextIndex === activeIndex) return;
    // 1. Keep the current page on top as the falling sheet
    setFallingPage({ index: activeIndex, direction });
    // 2. Immediately switch the sheet underneath to the next page
    setActiveIndex(nextIndex);
    setIsDropping(false);

    // 3. Kick off the fall animation on the very next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsDropping(true));
    });

    // 4. Clean up the falling sheet once it drops out of view
    setTimeout(() => {
      setFallingPage(null);
      setIsDropping(false);
    }, 450);
  };

  const changePage = (direction) => {
    const nextIndex =
      direction === 'next'
        ? (activeIndex + 1) % total
        : (activeIndex - 1 + total) % total;
    triggerDrop(nextIndex, direction);
  };

  const goToPage = (idx) => {
    triggerDrop(idx, idx > activeIndex ? 'next' : 'prev');
  };

  const vacancies = activeDept.openCount ?? 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* LEFT COLUMN: 3D Stacked Page-Turning Book Deck */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div
          className="relative w-full max-w-[460px] h-[290px] sm:h-[310px]"
          style={{ perspective: '1200px' }}
        >
          {/* Stacked Back Pages (Book Depth Effect) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-canvas gn-hairline rounded-2xl shadow-sm -rotate-3 translate-y-2.5 scale-[0.95] opacity-60 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-canvas gn-hairline rounded-2xl shadow-sm rotate-2 translate-y-1.5 scale-[0.97] opacity-80 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-canvas gn-hairline rounded-2xl shadow-sm -rotate-1 translate-y-1 scale-[0.985] pointer-events-none"
          />

          {/* Next Sheet (immediately visible underneath) */}
          <div
            onClick={() => changePage('next')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                changePage('next');
              }
            }}
            aria-label={`Next department (${activeDept.name})`}
            className="relative z-10 w-full h-full bg-canvas gn-hairline rounded-2xl shadow-md p-7 sm:p-8 flex flex-col justify-between cursor-pointer select-none overflow-hidden group"
          >
            <div>
              {/* Top Row: Number Pill + Dept Icon */}
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-brand-saffron/25 text-brand-ochre-dark font-mono text-xs font-bold tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <ActiveIcon
                  className="w-5 h-5 text-brand-forest stroke-[1.75]"
                  aria-hidden="true"
                />
              </div>

              {/* Department Title */}
              <h3 className="font-display text-2xl sm:text-[28px] font-bold text-ink tracking-tight leading-tight mb-3">
                {activeDept.name}
              </h3>

              {/* Open Roles Badge */}
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-brand-forest text-xs font-semibold border border-emerald-200/70 mb-4">
                {vacancies} Open {vacancies === 1 ? 'Role' : 'Roles'}
              </span>

              {/* Description */}
              <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
                {activeDept.description}
              </p>
            </div>

            {/* Bottom-Right Curling Page-Turn Corner */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-0 w-14 h-14 pointer-events-none transition-transform duration-300 group-hover:scale-110 origin-bottom-right"
            >
              <div
                className="w-full h-full"
                style={{
                  background:
                    'linear-gradient(135deg, transparent 48%, rgba(15,23,42,0.08) 50%, #f1f5f9 53%, #ffffff 100%)',
                  boxShadow: '-3px -3px 8px rgba(15,23,42,0.08)',
                  borderTopLeftRadius: '14px',
                }}
              />
            </div>
          </div>

          {/* Falling Previous Sheet (drops down over the visible next sheet) */}
          {fallingPage && (() => {
            const dropDept = departments[fallingPage.index];
            const DropIcon = departmentIcons[dropDept.slug] || Code2;
            const dropVacancies = dropDept.openCount ?? 0;
            return (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-20 w-full h-full bg-canvas gn-hairline rounded-2xl shadow-lg p-7 sm:p-8 flex flex-col justify-between pointer-events-none select-none overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
                style={{
                  transformOrigin: 'center bottom',
                  transform: isDropping
                    ? fallingPage.direction === 'next'
                      ? 'translateY(115%) rotate(7deg) scale(0.96)'
                      : 'translateY(115%) rotate(-7deg) scale(0.96)'
                    : 'translateY(0%) rotate(0deg) scale(1)',
                  opacity: isDropping ? 0 : 1,
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-brand-saffron/25 text-brand-ochre-dark font-mono text-xs font-bold tabular-nums">
                      {String(fallingPage.index + 1).padStart(2, '0')}
                    </span>
                    <DropIcon className="w-5 h-5 text-brand-forest stroke-[1.75]" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] font-bold text-ink tracking-tight leading-tight mb-3">
                    {dropDept.name}
                  </h3>

                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-brand-forest text-xs font-semibold border border-emerald-200/70 mb-4">
                    {dropVacancies} Open {dropVacancies === 1 ? 'Role' : 'Roles'}
                  </span>

                  <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
                    {dropDept.description}
                  </p>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Loop Navigation Controls */}
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={() => changePage('prev')}
            aria-label="Previous department"
            className="w-9 h-9 rounded-full bg-canvas gn-hairline flex items-center justify-center text-ink-secondary hover:text-brand-forest hover:border-brand-forest/40 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="font-mono text-xs font-medium text-ink-secondary tabular-nums min-w-[36px] text-center">
            {activeIndex + 1} / {total}
          </span>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Department pages">
            {departments.map((dept, idx) => (
              <button
                key={dept.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Go to ${dept.name}`}
                onClick={() => goToPage(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-5 bg-brand-forest'
                    : 'w-2 bg-border-strong hover:bg-brand-forest/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => changePage('next')}
            aria-label="Next department"
            className="w-9 h-9 rounded-full bg-canvas gn-hairline flex items-center justify-center text-ink-secondary hover:text-brand-forest hover:border-brand-forest/40 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-ink-muted">
          Click the page corner or arrows to flip through departments
        </p>
      </div>

      {/* RIGHT COLUMN: Synced Detailed Role Card */}
      <div className="lg:col-span-6 bg-canvas gn-hairline rounded-2xl shadow-sm p-7 sm:p-8 transition-all duration-300">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-border-hairline">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-sm">
              <ActiveIcon className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink leading-snug mb-2">
                {activeDept.name}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-brand-forest text-xs font-semibold border border-emerald-200/70">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {vacancies} {vacancies === 1 ? 'Vacancy' : 'Vacancies'} Available
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface text-ink-secondary text-xs font-medium border border-border-hairline">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{meta.roleType}</span>
                </span>
              </div>
            </div>
          </div>

          <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-surface text-ink-secondary text-xs font-medium border border-border-hairline whitespace-nowrap shrink-0">
            {meta.badgeLabel}
          </span>
        </div>

        {/* Summary */}
        <p className="text-sm text-ink-secondary leading-relaxed mt-5 mb-5">
          {meta.summary}
        </p>

        {/* Required Skills (LOGO ICONS ONLY — NO TEXT LABELS) */}
        <div className="mb-6">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
          Required Skills
        </h4>

        <div className="flex flex-wrap items-center gap-2.5">
          {meta.skills.map((skillKey) => {
            const skill = skillLogos[skillKey];

            if (!skill) 
              return null;

            return (
              <div
                key={skillKey}
                title={skill.label}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm`}
              >
                {skill.image && (
                  <img
                    src={skill.image}
                    alt={skill.label}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

        {/* Key Responsibilities */}
        <div className="mb-7">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
            Key Responsibilities
          </h4>
          <ul className="space-y-2.5">
            {meta.responsibilities.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink-secondary leading-snug">
                <CheckCircle2
                  className="w-4 h-4 text-brand-forest shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <Button
          size="lg"
          className="w-full"
          onClick={() => onExplore(activeDept.name)}
        >
          <span>Explore Details</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

const heroSlides = [
  {
    src: brandConfig.media.heroWorkspace,
    alt: 'Software engineers collaborating inside a daylight-filled GrowthNest studio',
  },
  {
    src: brandConfig.media.workplace1,
    alt: 'GrowthNest team members collaborating around laptops and design sketches',
  },
  {
    src: brandConfig.media.workplace2,
    alt: 'Software developer working attentively in calm daylight near tall windows',
  },
  {
    src: brandConfig.media.workplace3,
    alt: 'Software developer working attentively in calm daylight near tall windows',
  },
  {
    src: brandConfig.media.workplace4,
    alt: 'Two engineers discussing architecture during a mentorship review session',
  },
  {
    src: brandConfig.media.heroWorkspace, // Replace with your 5th image URL/key in brandConfig
    alt: 'Modern engineering workspace at GrowthNest',
  },
];

function HeroSlideshow({ slides = heroSlides, interval = 4000 }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [paused, slides.length, interval]);

  return (
    <div
      data-hero-reveal
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="sm:col-span-12 relative rounded-2xl overflow-hidden gn-hairline h-[360px] sm:h-[360px] bg-surface group"
    >
      {/* Horizontal sliding track */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={`${slide.src}-${index}`}
            aria-hidden={index !== current}
            className="w-full h-full shrink-0"
          >
            <SafeImage
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Subtle bottom gradient for dot visibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent z-20 pointer-events-none"
      />

      {/* Slide indicator dots */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
        role="tablist"
        aria-label="Hero slideshow"
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={index === current}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === current
                ? 'w-6 bg-white shadow-sm'
                : 'w-2 bg-white/55 hover:bg-white/85'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function LandingPage() {
  const pageRef = useRef(null);
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([fetchDepartments(), fetchJobs()]).then(([deptRes, jobRes]) => {
      if (!active) return;
      setDepartments(deptRes.items || []);
      const jobs = jobRes.items || [];
      setFeaturedJobs(jobs.filter((j) => j.featured).slice(0, 4));
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const cleanHero = runHeroReveal(pageRef);
    const cleanScroll = runScrollReveals(pageRef);
    return () => {
      cleanHero?.();
      cleanScroll?.();
    };
  }, []);

  return (
    <div ref={pageRef} className="bg-canvas">
      {/* 1. Asymmetric Bento Hero */}
      <section className="w-full mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Typography Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-surface gn-hairline rounded-2xl p-8 sm:p-10">
            <div>
              <p
                data-hero-reveal
                className="text-sm font-medium text-brand-forest mb-5"
              >
                {brandConfig.platformName}
              </p>
              <h1
                data-hero-reveal
                className="font-display font-bold text-ink tracking-tight leading-[1] mb-6"
                style={{ fontSize: 'clamp(1.25rem, 3.2vw, 2.6rem)' }}
              >
                {brandConfig.heroHeadline}
              </h1>
              <p
                data-hero-reveal
                className="text-[15px] sm:text-base text-ink-secondary leading-relaxed max-w-md mb-8"
              >
                {brandConfig.heroSubheading}
              </p>
            </div>

            <div data-hero-reveal className="flex-1 flex items-center justify-center my-4">
              <DotLottieReact
                src="/assets/animations/OfficeBoy.lottie"
                loop
                autoplay
                renderConfig={{ autoResize: true }}
                className="h-45 w-auto"
              />
            </div>

            <div data-hero-reveal className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-hairline">
              <Link to="/jobs">
                <Button size="lg">
                  <span>Explore Opportunities</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/culture">
                <Button variant="secondary" size="lg">
                  Discover Our Culture
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Bento Image Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6">
            <HeroSlideshow />

            <div
              data-hero-reveal
              className="sm:col-span-7 bg-brand-forest text-white rounded-2xl p-6 flex flex-col justify-between min-h-[144px]"
            >
              <p className="text-xs font-medium text-brand-saffron">
                Official Company Portal
              </p>
              <p className="text-base sm:text-lg font-display font-semibold leading-snug">
                Direct hiring for GrowthNest product, engineering, and design teams — no third-party listings.
              </p>
            </div>

            <Link
              data-hero-reveal
              to="/process"
              className="sm:col-span-5 bg-surface-muted hover:bg-brand-saffron/25 transition-colors gn-hairline rounded-2xl p-6 flex flex-col justify-between min-h-[144px] group"
            >
              <div className="flex items-center justify-between text-brand-forest">
                <span className="text-xs font-semibold">Hiring Journey</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-sm font-medium text-ink leading-snug">
                7 clear stages from discovery to onboarding.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Explore Opportunities by Department (Interactive Book Deck + Details) */}
      <section className="bg-surface border-y border-border-hairline py-16 lg:py-24" data-reveal-group>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-forest mb-2">
                Departments & Teams
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
                Explore teams and disciplines
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                Flip through each discipline to view matching demonstration openings across GrowthNest.
              </p>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:text-brand-forest-hover whitespace-nowrap shrink-0"
            >
              <span>View all departments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <DepartmentBookShowcase
            departments={departments}
            onExplore={(deptName) => navigate(`/jobs?department=${encodeURIComponent(deptName)}`)}
          />
        </div>
      </section>

      {/* 3. Featured Opportunities */}
      <section className="w-full mx-auto px-5 sm:px-8 py-16 lg:py-24" data-reveal-group>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="w-full">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
              Featured opportunities
            </h2>
            <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
              Sample Phase 1 job listings representing the structure of published GrowthNest roles.
            </p>
          </div>
          <Link to="/jobs">
            <Button variant="secondary" size="sm">
              <span>View all listings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredJobs.map((job) => (
            <div key={job.id} data-reveal-item>
              <JobCard job={job} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Editorial Company Culture Bento Grid */}
      <section className="bg-surface border-y border-border-hairline py-16 lg:py-24" data-reveal-group>
        <div className="w-full mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="w-full">
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
                Life at {brandConfig.companyName}
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                A calm, thoughtful engineering environment built around clear ownership, continuous learning, and respectful collaboration.
              </p>
            </div>
            <Link
              to="/culture"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:text-brand-forest-hover whitespace-nowrap shrink-0"
            >
              <span>Read more about culture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div data-reveal-item className="md:col-span-7 rounded-2xl overflow-hidden gn-hairline bg-canvas flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={brandConfig.media.cultureCollaboration}
                  alt="GrowthNest team members collaborating around laptops and design sketches"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-ink mb-1.5">Collaborative craft</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Engineers, designers, and reviewers work side by side from early wireframes through release verification — minimizing unnecessary handoffs.
                </p>
              </div>
            </div>

            <div data-reveal-item className="md:col-span-5 rounded-2xl overflow-hidden gn-hairline bg-canvas flex flex-col">
              <div className="aspect-[4/3] md:flex-1 w-full overflow-hidden min-h-[240px]">
                <SafeImage
                  src={brandConfig.media.cultureFocus}
                  alt="Software developer working attentively in calm daylight near tall windows"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-ink mb-1.5">Space for deep work</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Focused blocks without constant meeting churn help teams write dependable, readable software.
                </p>
              </div>
            </div>

            <div data-reveal-item className="md:col-span-5 bg-canvas gn-hairline rounded-2xl p-8 flex flex-col justify-between">
              <p className="text-xs font-semibold text-brand-ochre-dark mb-4">Growth Principle</p>
              <div>
                <h3 className="text-xl font-semibold text-ink mb-3">
                  Mentorship woven into everyday code reviews
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Whether joining as an intern or a senior engineer, thoughtful feedback and transparent architecture discussions help everyone sharpen their craft.
                </p>
              </div>
            </div>

            <div data-reveal-item className="md:col-span-7 rounded-2xl overflow-hidden gn-hairline bg-canvas grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-7 overflow-hidden min-h-[220px]">
                <SafeImage
                  src={brandConfig.media.cultureLearning}
                  alt="Two engineers discussing architecture during a mentorship review session"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 p-6 flex flex-col justify-center">
                <h3 className="text-lg font-semibold text-ink mb-2">Learning & growth</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Regular architecture walkthroughs, documentation habits, and practical project ownership keep career paths clear.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Recruitment Journey (Winding Route & Destination Pins) */}
      <section className="w-full mx-auto px-5 sm:px-8 py-16 lg:py-24" data-reveal-group>
        <div className="w-full mb-10">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-forest mb-2">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>The Road to {brandConfig.companyName}</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
            Our recruitment journey
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
            Follow the 7 destination stops along our hiring route. Click any stop pin to view stage details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          {/* LEFT COLUMN: Winding Route Map with Interactive Pins */}
          <div className="lg:col-span-7">
            {/* Desktop / Tablet SVG Winding Route */}
            <div className="hidden sm:block relative max-w-3xl aspect-520/440 rounded-3xl bg-surface/60 gn-hairline overflow-hidden">
              {/* Subtle topographic grid lines */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(21,94,55,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,94,55,0.06) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Route Label */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[43%] right-8 text-[10px] font-mono uppercase tracking-widest text-ink-muted pointer-events-none"
              >
                Route: Discovery → Onboarding
              </div>

              {/* Winding Road Path */}
              <svg
                viewBox="0 0 520 440"
                className="relative z-10 w-full h-full"
                aria-hidden="true"
              >
                {/* Soft outer glow trail */}
                <path
                  d={routePathD}
                  fill="none"
                  stroke="rgba(21, 94, 55, 0.14)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Crisp road line */}
                <path
                  d={routePathD}
                  fill="none"
                  stroke="#155e37"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Interactive Destination Stop Pins */}
              <div
                className="absolute inset-0 z-20"
                role="tablist"
                aria-label="Hiring stages"
              >
                {hiringStages.map((stage, idx) => {
                  const pos = routeStops[idx];
                  const selected = idx === activeStage;
                  const completed = idx < activeStage;
                  const isLast = idx === hiringStages.length - 1;

                  const labelPosition =
                    pos.labelSide === 'right'
                      ? 'left-full ml-3 top-1/2 -translate-y-1/2 text-left'
                      : pos.labelSide === 'left'
                        ? 'right-full mr-3 top-1/2 -translate-y-1/2 text-right'
                        : 'bottom-full mb-2.5 left-1/2 -translate-x-1/2 text-center';

                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStage(idx)}
                      style={{
                        left: `${(pos.x / 520) * 100}%`,
                        top: `${(pos.y / 440) * 100}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
                    >
                      {/* Active Pulse Ring */}
                      {selected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -m-2.5 rounded-full bg-brand-forest/20 animate-ping"
                        />
                      )}

                      {/* Flag on Start (01) and Finish (07) when active or last */}
                      {isLast && (
                        <Flag
                          aria-hidden="true"
                          className={`w-4 h-4 absolute -top-5 left-1/2 -translate-x-1/2 ${
                            selected ? 'text-brand-forest fill-brand-forest' : 'text-brand-forest/70'
                          }`}
                        />
                      )}

                      {/* Pin Circle */}
                      <span
                        className={`relative flex items-center justify-center w-10 h-10 rounded-full font-mono text-xs font-bold tabular-nums border-2 transition-all duration-300 shadow-sm ${
                          selected
                            ? 'bg-brand-forest text-white border-white scale-115 shadow-md'
                            : completed
                              ? 'bg-emerald-100 text-brand-forest border-brand-forest/50'
                              : 'bg-canvas text-ink-secondary border-border-strong group-hover:border-brand-forest group-hover:text-brand-forest group-hover:scale-105'
                        }`}
                      >
                        {stage.step}
                      </span>

                      {/* Stop Label */}
                      <span
                        className={`absolute whitespace-nowrap text-xs font-semibold transition-colors ${labelPosition} ${
                          selected
                            ? 'text-brand-forest'
                            : 'text-ink group-hover:text-brand-forest'
                        }`}
                      >
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Vertical Route Fallback */}
            <div className="sm:hidden relative pl-8 space-y-4 before:content-[''] before:absolute before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:border-l-2 before:border-dashed before:border-brand-forest/35">
              {hiringStages.map((stage, idx) => {
                const selected = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`relative w-full text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-brand-forest text-white border-brand-forest'
                        : 'bg-canvas text-ink border-border-hairline hover:bg-surface'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold border-2 ${
                        selected
                          ? 'bg-brand-forest text-white border-white'
                          : 'bg-canvas text-brand-forest border-brand-forest/40'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold">{stage.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Active Destination Stop Detail Card */}
          <div className="lg:col-span-5 bg-canvas gn-hairline rounded-3xl p-7 sm:p-8 shadow-sm flex flex-col justify-between min-h-[400px]">
            <div>
              {/* Header Badge Row */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <p className="font-mono text-xs text-brand-forest font-semibold uppercase tracking-wide">
                  Stage {hiringStages[activeStage].step} of 07
                </p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-brand-forest text-[11px] font-semibold border border-emerald-200/70">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  <span>Stop active</span>
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-2xl sm:text-[26px] font-bold text-ink tracking-tight mb-3">
                {hiringStages[activeStage].title}
              </h3>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed pb-6 border-b border-border-hairline">
                {hiringStages[activeStage].detail}
              </p>

              {/* What to Expect Checklist */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-forest mb-3">
                  What to expect
                </p>
                <ul className="space-y-2.5">
                  {stageExtras[activeStage].highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary leading-snug"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-brand-forest shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Milestone Callout */}
              <div className="mt-6 rounded-2xl bg-surface gn-hairline px-4 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-ink-muted">
                    Milestone {hiringStages[activeStage].step}:
                  </p>
                  <p className="text-sm font-bold text-ink">
                    {stageExtras[activeStage].milestone}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-brand-forest flex items-center justify-center border border-emerald-200/70 shrink-0">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Footer Navigation Controls */}
            <div className="mt-7 pt-5 border-t border-border-hairline flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setActiveStage((s) => (s > 0 ? s - 1 : hiringStages.length - 1))
                  }
                >
                  Previous
                </Button>
                <Button
                  size="sm"
                  onClick={() =>
                    setActiveStage((s) => (s < hiringStages.length - 1 ? s + 1 : 0))
                  }
                >
                  <span>Next stage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
              <Link
                to="/process"
                className="text-xs font-semibold text-brand-forest hover:underline whitespace-nowrap"
              >
                Full guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Opportunities by Experience */}
      {/* 6. Opportunities by Experience (Stepped Career Progression) */}
      <section className="bg-surface border-y border-border-hairline py-16 lg:py-24" data-reveal-group>
        <div className="w-full mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-forest mb-2">
                Career Tracks
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
                Paths for every career stage
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                Explore openings tailored to where you are today — from first internships to senior technical ownership.
              </p>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:text-brand-forest-hover whitespace-nowrap shrink-0"
            >
              <span>Browse all tracks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {experienceTracks.map((track, idx) => {
              // Stepped progression indicator (1 = Intern/Early, 2 = Fresher, 3 = Experienced)
              const level =
                track.id === 'Intern' ? 1 : track.id === 'Fresher' ? 2 : 3;

              return (
                <button
                  key={track.id}
                  type="button"
                  data-reveal-item
                  onClick={() =>
                    navigate(`/jobs?experience=${encodeURIComponent(track.id)}`)
                  }
                  className="group text-left bg-canvas gn-hairline rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-forest/45 hover:shadow-sm cursor-pointer relative overflow-hidden"
                >
                  {/* Subtle top accent line that grows on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-brand-forest scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />

                  <div>
                    {/* Top Row: Stage Index + Stepped Growth Bars */}
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="font-mono text-xs font-semibold text-brand-ochre-dark tracking-wide">
                        0{idx + 1} · {track.subtitle}
                      </span>

                      <div
                        className="flex items-end gap-1 h-4"
                        aria-hidden="true"
                      >
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`w-1.5 rounded-full transition-colors duration-300 ${
                              step === 1
                                ? 'h-2'
                                : step === 2
                                  ? 'h-3'
                                  : 'h-4'
                            } ${
                              step <= level
                                ? 'bg-brand-forest'
                                : 'bg-border-hairline group-hover:bg-brand-forest/25'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight mb-3 group-hover:text-brand-forest transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-8">
                      {track.description}
                    </p>
                  </div>

                  {/* Bottom Hairline Action Row */}
                  <div className="pt-5 border-t border-border-hairline flex items-center justify-between gap-4 w-full">
                    <span className="text-sm font-semibold text-ink group-hover:text-brand-forest transition-colors">
                      {track.cta}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-surface border border-border-hairline flex items-center justify-center text-ink-secondary transition-all duration-300 group-hover:bg-brand-forest group-hover:text-white group-hover:border-brand-forest shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
