import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  Share2,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { fetchJobById, fetchJobs } from '../../services/jobService';
import { useApp } from '../../context/AppContext';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import JobCard from '../../components/jobs/JobCard';
import DemoNotice from '../../components/feedback/DemoNotice';

export function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { demoRole, isJobSaved, toggleSavedJob, setIntendedRoute, notify } = useApp();

  const [job, setJob] = useState(null);
  const [related, setRelated] = useState([]);
  const [source, setSource] = useState('loading');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const isCandidatePortal = pathname.startsWith('/candidate');
  const jobsBasePath = isCandidatePortal ? '/candidate/jobs' : '/jobs';

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchJobById(id), fetchJobs()])
      .then(([detailRes, listRes]) => {
        if (!active) return;
        setJob(detailRes.item);
        setSource(detailRes.source);
        if (detailRes.item) {
          const peers = (listRes.items || [])
            .filter((item) => item.id !== detailRes.item.id)
            .slice(0, 2);
          setRelated(peers);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleApply = () => {
    const applyPath = `/candidate/apply/${job.id}`;
    if (!demoRole) {
      setIntendedRoute(applyPath);
      notify('Sign in with a demo candidate role to preview the application form.', 'info');
      navigate('/login');
      return;
    }
    navigate(applyPath);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    notify('Role link copied to clipboard.', 'info');
    setTimeout(() => setCopied(false), 1800);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 animate-pulse space-y-6">
        <div className="h-7 w-32 bg-surface-muted rounded-full" />
        <div className="h-10 w-2/3 bg-surface-muted rounded-xl" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          <div className="lg:col-span-8 h-96 bg-surface-muted rounded-2xl" />
          <div className="lg:col-span-4 h-72 bg-surface-muted rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16">
        <EmptyState
          title="Job opening not found"
          description="This listing may have been removed or is not currently published."
          actionLabel="Back to Explore Jobs"
          onAction={() => navigate(jobsBasePath)}
        />
      </div>
    );
  }

  const saved = isJobSaved(job.id);

  const summaryItems = [
    { icon: Building2, label: 'Department', value: job.department_name },
    { icon: MapPin, label: 'Location', value: job.location },
    { icon: Wifi, label: 'Work mode', value: job.work_mode },
    { icon: Briefcase, label: 'Type', value: job.employment_type },
    {
      icon: Clock,
      label: 'Experience',
      value: job.experience_range || job.experience_level,
      tabular: true,
    },
    ...(job.deadline
      ? [{ icon: Calendar, label: 'Apply by', value: job.deadline, tabular: true }]
      : []),
  ];

  return (
    <div className="bg-surface min-h-[80vh]">
      {/* Modern Hero Header */}
      {/* Modern Hero Header with Lottie on the Right */}
      <div className="bg-linear-to-b from-emerald-50/60 via-canvas to-canvas border-b border-border-hairline/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Left Side: Back button, Badges, Title & Meta */}
            <div className="min-w-0 flex-1">
              <Link
                to={jobsBasePath}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-canvas border border-border-hairline text-xs font-medium text-ink-secondary hover:text-brand-forest hover:border-brand-forest/30 mb-6 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to all roles</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2 mb-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-forest/10 text-brand-forest">
                  <Sparkles className="w-3 h-3" />
                  {job.department_name}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-surface border border-border-hairline text-ink-secondary">
                  {job.employment_type}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-surface border border-border-hairline text-ink-secondary">
                  {job.work_mode}
                </span>
                {source === 'demo' && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 border border-amber-200/80 text-amber-800">
                    Demo listing
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
                {job.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-forest" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-forest" />
                  {job.experience_range || job.experience_level}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-4 h-4 text-brand-forest" />
                  Posted {job.posted_date}
                </span>
              </div>
            </div>

            {/* Right Side: .lottie Animation */}
            <div className="hidden sm:flex items-center justify-center shrink-0 w-44 h-44 lg:w-52 lg:h-52">
              <DotLottieReact
                src="/assets/animations/Meeting.lottie"
                loop
                autoplay
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Structured Job Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Overview */}
            <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink mb-3">Role overview</h2>
              <p className="text-[15px] text-ink-secondary leading-relaxed">{job.overview}</p>
            </section>

            {/* Responsibilities */}
            {job.responsibilities?.length > 0 && (
              <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-ink mb-4">What you&apos;ll do</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[15px] text-ink-secondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-brand-forest shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Qualifications */}
            {(job.required_qualifications?.length > 0 || job.preferred_qualifications?.length > 0) && (
              <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-7">
                {job.required_qualifications?.length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-ink mb-4">Required qualifications</h2>
                    <ul className="space-y-3">
                      {job.required_qualifications.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15px] text-ink-secondary leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-brand-forest/10 text-brand-forest flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {job.preferred_qualifications?.length > 0 && (
                  <div className="pt-6 border-t border-border-hairline/70">
                    <h2 className="text-lg font-bold text-ink mb-4">Nice to have</h2>
                    <ul className="space-y-3">
                      {job.preferred_qualifications.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15px] text-ink-secondary leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-surface text-ink-muted flex items-center justify-center shrink-0 mt-0.5">
                            <Sparkles className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Skills Chips */}
            {job.skills?.length > 0 && (
              <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-4 h-4 text-brand-forest" />
                  <h2 className="text-lg font-bold text-ink">Key skills</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface border border-border-hairline text-ink hover:border-brand-forest/40 hover:bg-brand-forest/5 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <DemoNotice message="In Phase 1, selecting Apply Now routes you to the demonstration single-page application preview. Real database submissions and AWS S3 resume uploads are deferred to Phase 2." />
          </div>

          {/* Right: Elevated Sticky Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_6px_24px_rgba(12,53,32,0.06)] overflow-hidden">
            <div className="h-1.5 bg-linear-to-r from-brand-forest via-brand-kelly to-emerald-400" />

            <div className="p-6 space-y-6">
              <div>
                <h2 className="text-base font-bold text-ink mb-4">Position summary</h2>
                <dl className="space-y-3.5 text-sm">
                  {summaryItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center justify-between gap-4">
                        <dt className="flex items-center gap-2.5 text-ink-muted">
                          <span className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center shrink-0">
                            <Icon className="w-3.5 h-3.5 text-brand-forest" />
                          </span>
                          <span>{item.label}</span>
                        </dt>
                        <dd
                          className={`font-semibold text-ink text-right ${
                            item.tabular ? 'tabular-nums' : ''
                          }`}
                        >
                          {item.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border-hairline/70">
                <Button className="w-full !rounded-xl shadow-sm" size="lg" onClick={handleApply}>
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>

                <div className="grid grid-cols-2 gap-2.5">
                  <Button
                    variant="secondary"
                    className="w-full !rounded-xl text-xs"
                    onClick={() => {
                      toggleSavedJob(job.id);
                      notify(saved ? 'Removed from saved jobs.' : 'Saved to your job list.', 'info');
                    }}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${saved ? 'fill-current text-brand-forest' : ''}`}
                    />
                    <span>{saved ? 'Saved' : 'Save Role'}</span>
                  </Button>

                  <Button
                    variant="secondary"
                    className="w-full !rounded-xl text-xs"
                    onClick={handleShare}
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-brand-forest" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    <span>{copied ? 'Copied' : 'Share'}</span>
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Opportunities */}
        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-border-hairline/80">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                  Explore More
                </p>
                <h2 className="text-2xl font-bold text-ink mt-0.5">Related opportunities</h2>
              </div>
              <Link
                to={jobsBasePath}
                className="text-xs font-semibold text-brand-forest hover:underline inline-flex items-center gap-1"
              >
                <span>View all roles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <JobCard key={item.id} job={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default JobDetailsPage;