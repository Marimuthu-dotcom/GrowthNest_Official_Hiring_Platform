import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  FileText,
  Video,
} from 'lucide-react';
import DemoNotice from '../../components/feedback/DemoNotice';
import Button from '../../components/common/Button';
import { demoCandidateApplications, demoCandidateProfile } from '../../data/mock/candidateData';
import { demoJobs } from '../../data/mock/jobsData';
import { useApp } from '../../context/AppContext';

const PIPELINE_STAGES = ['Applied', 'Review', 'Shortlist', 'Interview', 'Decision'];

function getStageMeta(status) {
  switch (status) {
    case 'Interview Scheduled':
      return {
        label: 'Stage 4 of 5: Interview Scheduled',
        stepIndex: 3,
        badgeClass: 'bg-sky-50 text-sky-700 border border-sky-200/80',
        activeColor: 'amber',
      };
    case 'Shortlisted':
      return {
        label: 'Stage 3 of 5: Shortlisted',
        stepIndex: 2,
        badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
        activeColor: 'green',
      };
    case 'Under Review':
      return {
        label: 'Stage 2 of 5: Under Review',
        stepIndex: 1,
        badgeClass: 'bg-amber-50 text-amber-800 border border-amber-200/80',
        activeColor: 'amber',
      };
    case 'Rejected':
      return {
        label: 'Archived / Rejected',
        stepIndex: -1,
        badgeClass: 'bg-rose-50 text-rose-700 border border-rose-200/80',
        activeColor: 'red',
      };
    default:
      return {
        label: 'Stage 1 of 5: Applied',
        stepIndex: 0,
        badgeClass: 'bg-surface-muted text-ink-secondary border border-border-hairline',
        activeColor: 'green',
      };
  }
}

export function CandidateDashboard() {
  const { savedJobIds } = useApp();

  const firstName = demoCandidateProfile.fullName.split(' ')[0];
  const activeApps = demoCandidateApplications.filter((a) => a.status !== 'Rejected');
  const interviewApp =
    demoCandidateApplications.find((a) => a.status === 'Interview Scheduled') ||
    demoCandidateApplications[0];
  const interviewCount = demoCandidateApplications.filter(
    (a) => a.status === 'Interview Scheduled'
  ).length;
  const recommended = demoJobs.slice(1, 3);

  const completion = demoCandidateProfile.profileCompletion;
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (completion / 100) * ringCircumference;

  const checklist = [
    { label: 'Verified Resume uploaded', done: true },
    { label: 'GitHub & Portfolio linked', done: true },
    { label: 'Add project case study (+10%)', done: false },
    { label: 'Add brief video intro (+12%)', done: false },
  ];

  const liveUpdates = [
    { date: 'Today', text: 'Interview confirmed with Sarah Chen (Engineering Lead)' },
    { date: 'Dec 24', text: 'Shortlisted for technical stage' },
    { date: 'Dec 21', text: 'Profile review completed' },
  ];

  const matchMeta = [
    { match: '96% Skill Match', ctc: '₹16–22L', tags: ['Python', 'Flask', 'PostgreSQL', 'AWS'] },
    { match: '89% Skill Match', ctc: '₹18–24L', tags: ['React', 'Node.js', 'TypeScript'] },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Top Greeting Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              Welcome back, {firstName}
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-surface border border-border-hairline text-ink-secondary">
              Candidate Hub
            </span>
          </div>
          <p className="text-sm text-ink-secondary mt-1">
            You have {interviewCount} upcoming interview{interviewCount === 1 ? '' : 's'} and{' '}
            {activeApps.length} active application{activeApps.length === 1 ? '' : 's'} in progress.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link to="/candidate/jobs">
            <Button size="sm" className="!rounded-lg px-4 gap-2 shadow-sm">
              <span>Explore Roles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Link
            to="/candidate/profile"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-canvas border border-border-hairline text-xs font-medium text-ink hover:bg-surface transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-ink-muted" />
            <span>Resume: {firstName}_CV.pdf (Verified)</span>
          </Link>
          <button
            type="button"
            aria-label="Notifications"
            className="p-2 rounded-lg bg-canvas border border-border-hairline text-ink-secondary hover:bg-surface hover:text-ink transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Phase 1 Notice */}
      <div>
        <DemoNotice />
      </div>

      {/* Main 12-Column Asymmetric Structure */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT 9 COLUMNS */}
        <div className="xl:col-span-9 space-y-8">
          {/* 1. Hero Focus Workspace */}
          {interviewApp && (
            <section className="rounded-2xl overflow-hidden border border-brand-forest/20 shadow-[0_6px_24px_rgba(12,53,32,0.06)] bg-linear-to-br from-amber-50/40 via-canvas to-emerald-50/50">
              <div className="bg-brand-forest px-6 py-2.5 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-canvas/90">
                  Next Milestone / Focus Workspace
                </p>
              </div>

              <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2.5 min-w-0">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wide bg-amber-300/70 text-amber-950">
                    Upcoming Interview · 3 Days to Go
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                    Technical Discussion — {interviewApp.jobTitle}
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    Jan 06, 2027 · 11:00 AM - 11:45 AM (IST)
                  </p>

                  <div className="pt-1.5">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-canvas border border-border-hairline text-xs text-ink-secondary">
                      <span className="w-5 h-5 rounded-full bg-brand-forest text-canvas flex items-center justify-center text-[10px] font-bold">
                        SC
                      </span>
                      <span>
                        <strong className="font-semibold text-ink">Sarah Chen</strong> · Engineering
                        Lead + 1 interviewer
                      </span>
                    </span>
                  </div>
                </div>

                {/* Actions + Prep Checklist */}
                <div className="flex flex-col sm:flex-row lg:items-center gap-6 shrink-0">
                  <div className="flex flex-col items-start sm:items-center gap-2">
                    <Link to={`/candidate/applications/${interviewApp.id}`}>
                      <Button size="sm" className="!rounded-lg px-5 gap-2 w-full">
                        <Video className="w-4 h-4" />
                        <span>Join Video Call</span>
                      </Button>
                    </Link>
                    <Link
                      to={`/candidate/applications/${interviewApp.id}`}
                      className="text-xs font-semibold text-ink hover:text-brand-forest transition-colors"
                    >
                      Interview Prep Guide
                    </Link>
                    <Link
                      to={`/candidate/applications/${interviewApp.id}`}
                      className="text-xs font-medium text-brand-forest hover:underline"
                    >
                      View Schedule Details
                    </Link>
                  </div>

                  <div className="space-y-2 text-xs text-ink-secondary border-t sm:border-t-0 sm:border-l border-border-hairline/80 pt-4 sm:pt-0 sm:pl-6">
                    <p className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand-forest shrink-0" />
                      <span>Portfolio reviewed</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand-forest shrink-0" />
                      <span>Review technical stack</span>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 2. Active Applications Pipeline Hub */}
          <section className="space-y-3.5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                  Active Applications Pipeline Hub
                </p>
                <h2 className="text-lg font-bold text-ink mt-0.5">
                  Your Active Application Tracks
                </h2>
              </div>
              <Link
                to="/candidate/applications"
                className="text-xs font-semibold text-brand-forest hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {demoCandidateApplications.slice(0, 3).map((app) => {
                const meta = getStageMeta(app.status);
                const isRejected = app.status === 'Rejected';

                return (
                  <Link
                    key={app.id}
                    to={`/candidate/applications/${app.id}`}
                    className="group bg-canvas rounded-2xl border border-border-hairline p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] transition-all flex flex-col justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-ink group-hover:text-brand-forest transition-colors leading-snug">
                        {app.jobTitle}
                      </h3>
                      <p className="text-[11px] text-ink-muted mt-1 tabular-nums">
                        {app.reference} · Applied {app.appliedDate}
                      </p>

                      <span
                        className={`inline-flex items-center mt-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    {/* Horizontal 5-Step Progress Track */}
                    {!isRejected ? (
                      <div className="py-1">
                        <div className="relative flex items-center justify-between">
                          <div className="absolute left-2 right-2 top-2.5 h-0.5 bg-surface-muted" />
                          <div
                            className="absolute left-2 top-2.5 h-0.5 bg-brand-forest transition-all duration-500"
                            style={{
                              width: `${Math.max(0, (meta.stepIndex / (PIPELINE_STAGES.length - 1)) * 100)}%`,
                            }}
                          />
                          {PIPELINE_STAGES.map((stage, idx) => {
                            const done = idx < meta.stepIndex;
                            const current = idx === meta.stepIndex;
                            return (
                              <div
                                key={stage}
                                className="relative z-10 flex flex-col items-center gap-1.5"
                              >
                                {done ? (
                                  <span className="w-5 h-5 rounded-full bg-brand-forest text-canvas flex items-center justify-center">
                                    <Check className="w-3 h-3" />
                                  </span>
                                ) : current ? (
                                  <span className="relative flex w-5 h-5 items-center justify-center">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-50" />
                                    <span className="relative w-5 h-5 rounded-full bg-amber-100 border-2 border-amber-500 flex items-center justify-center">
                                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                                    </span>
                                  </span>
                                ) : (
                                  <span className="w-5 h-5 rounded-full bg-canvas border-2 border-border-hairline" />
                                )}
                                <span
                                  className={`text-[10px] ${
                                    current
                                      ? 'font-bold text-ink'
                                      : done
                                      ? 'font-medium text-ink-secondary'
                                      : 'text-ink-muted'
                                  }`}
                                >
                                  {stage}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="h-10" />
                    )}

                    <p className="text-[11px] text-ink-secondary pt-2 border-t border-border-hairline/70">
                      {app.status === 'Interview Scheduled' ? (
                        <>
                          <strong className="text-ink">Next action:</strong> Video Interview on Jan
                          06 ·{' '}
                          <span className="text-brand-forest font-semibold group-hover:underline">
                            View details
                          </span>
                        </>
                      ) : app.status === 'Under Review' ? (
                        <>
                          <strong className="text-ink">Status:</strong> Profile reviewed, initial
                          screening complete
                        </>
                      ) : (
                        <>
                          <strong className="text-ink">Feedback:</strong> Experience mismatch
                        </>
                      )}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* 3. Smart Job Recommendations */}
          <section className="space-y-3.5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                  Curated Recommendations
                </p>
                <h2 className="text-lg font-bold text-ink mt-0.5">
                  Smart Job Recommendations · Based on your stack
                </h2>
              </div>
              <Link
                to="/candidate/jobs"
                className="text-xs font-semibold text-brand-forest hover:underline"
              >
                Browse all
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommended.map((job, idx) => {
                const extra = matchMeta[idx] || matchMeta[0];
                return (
                  <Link
                    key={job.id}
                    to={`/candidate/jobs/${job.id}`}
                    className="group bg-canvas rounded-2xl border border-border-hairline p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-brand-forest border border-emerald-200/70">
                        {extra.match}
                      </span>
                      <h3 className="text-base font-bold text-ink group-hover:text-brand-forest transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-xs text-ink-secondary">
                        {job.location} · {job.work_mode} · {extra.ctc}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[11px] text-ink-muted mr-0.5">Tags:</span>
                        {extra.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-surface text-[11px] font-medium text-ink-secondary border border-border-hairline/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest">
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT 3 COLUMNS: Control Rail */}
        <aside className="xl:col-span-3 space-y-5">
          {/* Profile Completion & Prep Card */}
          <div className="bg-canvas rounded-2xl border border-border-hairline p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
              Profile Completion &amp; Prep
            </p>

            {/* Radial Progress Ring */}
            <div className="flex flex-col items-center py-1">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-surface-muted"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="text-brand-kelly"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-lg font-bold text-ink tabular-nums leading-none">
                    {completion}%
                  </span>
                  <span className="text-[10px] text-ink-muted mt-0.5">Complete</span>
                </div>
              </div>
              <p className="text-xs font-medium text-ink-secondary mt-3">
                Profile Rating:{' '}
                <strong className="text-brand-forest">Highly Competitive</strong>
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              {checklist.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  {item.done ? (
                    <CheckCircle2 className="w-4 h-4 text-brand-kelly shrink-0" />
                  ) : (
                    <span className="w-4 h-4 rounded-sm border border-border-hairline shrink-0" />
                  )}
                  <span className={item.done ? 'text-ink' : 'text-ink-secondary'}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/candidate/profile"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest hover:underline pt-1"
            >
              <span>Update Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Metrics & Activity Summary Card */}
          <div className="bg-canvas rounded-2xl border border-border-hairline p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-3">
                Metrics &amp; Activity Summary
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-surface p-3 border border-border-hairline/60">
                  <p className="text-lg font-bold text-ink tabular-nums leading-none">
                    {demoCandidateApplications.length}
                  </p>
                  <p className="text-[11px] text-ink-secondary mt-1.5">Applications</p>
                  <p className="text-[10px] text-ink-muted">{activeApps.length} Active</p>
                </div>

                <div className="rounded-xl bg-surface p-3 border border-border-hairline/60">
                  <p className="text-lg font-bold text-ink tabular-nums leading-none">
                    {interviewCount}
                  </p>
                  <p className="text-[11px] text-ink-secondary mt-1.5">Upcoming Interview</p>
                  <p className="text-[10px] text-ink-muted">Jan 06</p>
                </div>

                <div className="rounded-xl bg-surface p-3 border border-border-hairline/60">
                  <p className="text-lg font-bold text-ink tabular-nums leading-none">
                    {savedJobIds.length}
                  </p>
                  <p className="text-[11px] text-ink-secondary mt-1.5">Saved Roles</p>
                  <p className="text-[10px] text-ink-muted">Shortlisted</p>
                </div>

                <div className="rounded-xl bg-surface p-3 border border-border-hairline/60">
                  <p className="text-lg font-bold text-ink tabular-nums leading-none">14</p>
                  <p className="text-[11px] text-ink-secondary mt-1.5">Profile Views</p>
                  <p className="text-[10px] text-brand-forest font-medium">+4 this week</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border-hairline/70 space-y-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                  Recent Activity Log / Feed
                </p>
                <h3 className="text-xs font-bold text-ink mt-1">Live Updates</h3>
              </div>

              <div className="space-y-3">
                {liveUpdates.map((item, i) => (
                  <div key={i} className="flex gap-3 text-xs">
                    <span className="w-11 shrink-0 text-[11px] font-medium text-ink-muted tabular-nums">
                      {item.date}
                    </span>
                    <p className="text-ink-secondary leading-snug">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CandidateDashboard;