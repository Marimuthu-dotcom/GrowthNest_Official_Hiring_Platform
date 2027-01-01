import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
} from 'lucide-react';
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
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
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
                className="font-display font-bold text-ink tracking-tight leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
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
            <div
              data-hero-reveal
              className="sm:col-span-12 relative rounded-2xl overflow-hidden gn-hairline min-h-[300px] sm:min-h-[360px] bg-surface"
            >
              <SafeImage
                src={brandConfig.media.heroWorkspace}
                alt="Software engineers collaborating inside a daylight-filled GrowthNest studio"
                className="w-full h-full object-cover"
              />
            </div>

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

      {/* 2. Explore Opportunities by Department */}
      <section className="bg-surface border-y border-border-hairline py-16 lg:py-24" data-reveal-group>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
                Explore teams and disciplines
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                Select a discipline to view matching demonstration openings across GrowthNest.
              </p>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:text-brand-forest-hover whitespace-nowrap shrink-0"
            >
              <span>Browse all roles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept, idx) => {
              const Icon = departmentIcons[dept.slug] || Code2;
              return (
                <button
                  key={dept.id}
                  type="button"
                  data-reveal-item
                  onClick={() => navigate(`/jobs?department=${encodeURIComponent(dept.name)}`)}
                  className="text-left bg-canvas gn-hairline gn-shadow-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono text-ink-muted tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Icon className="w-4 h-4 text-brand-kelly stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-ink group-hover:text-brand-forest transition-colors mb-1.5">
                      {dept.name}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-border-hairline flex items-center justify-between text-xs text-ink-secondary">
                    <span className="tabular-nums">{dept.openCount ?? 0} demo roles</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand-forest" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Opportunities */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24" data-reveal-group>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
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
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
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

      {/* 5. Interactive Recruitment Journey */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24" data-reveal-group>
        <div className="max-w-xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
            Our recruitment journey
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
            Click any stage below to see what to expect during the GrowthNest hiring process.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist" aria-label="Hiring stages">
            {hiringStages.map((stage, idx) => {
              const selected = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStage(idx)}
                  className={`text-left px-5 py-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3.5 ${
                    selected
                      ? 'bg-brand-forest text-white border-brand-forest'
                      : 'bg-canvas text-ink border-border-hairline hover:bg-surface hover:border-border-strong'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums mt-0.5 ${
                      selected ? 'text-brand-saffron' : 'text-ink-muted'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="text-sm font-semibold leading-snug">{stage.title}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-surface gn-hairline rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-brand-forest font-semibold mb-3">
                Stage {hiringStages[activeStage].step} of 07
              </p>
              <h3 className="text-2xl font-bold text-ink mb-4">
                {hiringStages[activeStage].title}
              </h3>
              <p className="text-[15px] text-ink-secondary leading-relaxed">
                {hiringStages[activeStage].detail}
              </p>
            </div>
            <div className="mt-8 pt-5 border-t border-border-hairline flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveStage((s) => (s > 0 ? s - 1 : hiringStages.length - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveStage((s) => (s < hiringStages.length - 1 ? s + 1 : 0))}
                >
                  Next stage
                </Button>
              </div>
              <Link to="/process" className="text-xs font-semibold text-brand-forest hover:underline whitespace-nowrap">
                Full guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Opportunities by Experience */}
      <section className="bg-surface border-y border-border-hairline py-16 lg:py-24" data-reveal-group>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-2">
              Paths for every career stage
            </h2>
            <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
              Explore openings tailored to where you are today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experienceTracks.map((track) => (
              <div
                key={track.id}
                data-reveal-item
                className="bg-canvas gn-hairline rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-brand-ochre-dark mb-3">{track.subtitle}</p>
                  <h3 className="text-xl font-semibold text-ink mb-3">{track.title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-8">
                    {track.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/jobs?experience=${encodeURIComponent(track.id)}`)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest hover:text-brand-forest-hover cursor-pointer"
                >
                  <span>{track.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Closing Call to Action */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="bg-brand-forest rounded-2xl p-8 sm:p-12 lg:p-16 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight mb-4">
              Ready to explore your next role at {brandConfig.companyName}?
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Browse open roles across software engineering, design, QA, data, and internships — or sign in to preview the candidate portal.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/jobs">
              <Button variant="accent" size="lg">
                <span>Explore Open Roles</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button
                variant="secondary"
                size="lg"
                className="bg-transparent text-white border-white/30 hover:bg-white/10 hover:border-white/50"
              >
                Preview Portals
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
