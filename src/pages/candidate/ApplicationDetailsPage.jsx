import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Hash,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import EmptyState from '../../components/common/EmptyState';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateApplications } from '../../data/mock/candidateData';

function normalizeState(step = {}) {
  const raw = String(step.state || step.status || '').toLowerCase();
  if (raw === 'completed' || raw === 'done' || step.completed) return 'completed';
  if (raw === 'current' || raw === 'active' || raw === 'in_progress') return 'current';
  if (raw === 'rejected' || raw === 'closed') return 'closed';
  return 'upcoming';
}

export function ApplicationDetailsPage() {
  const { appId } = useParams();
  const application = demoCandidateApplications.find((a) => a.id === appId);
  const steps = application?.timeline || [];

  const getDefaultIndex = (list = []) => {
    const currentIdx = list.findIndex((s) => normalizeState(s) === 'current');
    if (currentIdx !== -1) return currentIdx;
    const lastDone = [...list]
      .reverse()
      .findIndex((s) => normalizeState(s) === 'completed');
    if (lastDone !== -1) return list.length - 1 - lastDone;
    return 0;
  };

  const [selectedIndex, setSelectedIndex] = useState(() => getDefaultIndex(steps));

  useEffect(() => {
    setSelectedIndex(getDefaultIndex(steps));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appId, steps.length]);

  if (!application) {
    return (
      <EmptyState
        title="Application record not found"
        description="Return to My Applications to view your demonstration records."
        actionLabel="Back to My Applications"
        onAction={() => window.history.back()}
      />
    );
  }

  const isInterviewScheduled =
    application.status?.toLowerCase().includes('interview') ||
    steps.some((step) =>
      (step.title || step.label || '').toLowerCase().includes('interview')
    );

  const totalStages = steps.length;
  const completedStages = steps.filter(
    (s) => normalizeState(s) === 'completed'
  ).length;

  const activeStep = steps[selectedIndex] || steps[0];
  const activeState = normalizeState(activeStep);

  const progressCount = steps.filter(
    (s) => normalizeState(s) === 'completed' || normalizeState(s) === 'current'
  ).length;
  const fillPercent =
    totalStages > 1
      ? Math.min(100, Math.max(0, ((Math.max(progressCount, 1) - 1) / (totalStages - 1)) * 100))
      : 100;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      {/* Minimal Top Breadcrumb Row */}
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/candidate/applications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-forest transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to applications</span>
        </Link>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          Ref · <strong className="text-ink">{application.reference}</strong>
        </span>
      </div>

      {/* Asymmetrical Dossier Ticket (Strict Green & Neutral Palette) */}
      <section className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_6px_28px_rgba(12,53,32,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Ticket Body: Role Identity & Metadata Ledger */}
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-forest text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                {application.status}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-forest/8 text-brand-forest">
                <Clock className="w-3.5 h-3.5" />
                Applied {application.appliedDate}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
                {application.jobTitle}
              </h1>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-secondary mt-3">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-brand-forest" />
                  {application.department}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-forest" />
                  {application.location}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
                  <Hash className="w-3.5 h-3.5 text-brand-forest" />
                  {application.reference}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="pt-5 border-t border-border-hairline/70 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/8 px-2.5 py-1 rounded-lg tabular-nums">
                {String(completedStages || 1).padStart(2, '0')} /{' '}
                {String(totalStages).padStart(2, '0')} Stages
              </span>
              <span className="text-xs text-ink-muted">Live candidate record</span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/candidate/messages"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-surface border border-border-hairline text-ink hover:border-brand-forest/40 hover:text-brand-forest transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message HR</span>
              </Link>
              <Link
                to="/candidate/applications"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold bg-brand-forest text-white hover:bg-brand-forest/90 transition-colors"
              >
                <span>All Roles</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Ticket Stub: CALENDER.lottie Spotlight */}
        <div className="lg:col-span-4 bg-brand-forest/[0.03] border-t lg:border-t-0 lg:border-l border-dashed border-brand-forest/25 p-6 sm:p-7 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
            <DotLottieReact
              src="/assets/animations/CALENDER.lottie"
              loop
              autoplay
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-1.5 max-w-[240px]">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-forest">
              <Calendar className="w-3.5 h-3.5" />
              {isInterviewScheduled ? 'Interview Scheduled' : 'Application Active'}
            </span>
            <p className="text-xs text-ink-secondary leading-relaxed">
              {isInterviewScheduled
                ? 'Your interview stage is active. Check messages for your confirmed slot and panel details.'
                : 'Keep an eye on your notifications for updates as your application progresses.'}
            </p>
          </div>
        </div>
      </section>

      <DemoNotice message="Timeline stages and timestamps are demonstration records illustrating how real status history will appear once connected to MySQL in Phase 2." />

      {/* Integrated Interactive Recruitment Timeline Ledger */}
      <section className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 border-b border-border-hairline/70 flex flex-wrap items-center justify-between gap-3 bg-surface/40">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
              Hiring Ledger
            </p>
            <h2 className="text-lg font-bold text-ink mt-0.5">
              Recruitment timeline
            </h2>
          </div>
          <span className="text-xs font-mono text-ink-muted tabular-nums px-2.5 py-1 rounded-full bg-canvas border border-border-hairline/70">
            {totalStages} {totalStages === 1 ? 'stage' : 'stages'}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {totalStages === 0 ? (
            <p className="text-sm text-ink-muted py-4">
              No timeline stages available yet.
            </p>
          ) : (
            <div className="space-y-6">
              {/* DESKTOP: Horizontal Interactive Milestone Track */}
              <div className="hidden md:block">
                <div className="relative pt-2 pb-1">
                  <div
                    aria-hidden="true"
                    className="absolute top-[22px] left-6 right-6 h-0.5 bg-border-hairline rounded-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-[22px] left-6 h-0.5 bg-brand-forest rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `calc((100% - 3rem) * ${fillPercent / 100})` }}
                  />

                  <div
                    className="relative grid gap-2"
                    style={{ gridTemplateColumns: `repeat(${totalStages}, minmax(0, 1fr))` }}
                  >
                    {steps.map((step, idx) => {
                      const state = normalizeState(step);
                      const isSelected = idx === selectedIndex;
                      const label = step.title || step.label || step.stage || `Stage ${idx + 1}`;
                      const date = step.date || step.timestamp || step.time || '';

                      return (
                        <button
                          key={step.id || idx}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                        >
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-200 ${
                              state === 'completed'
                                ? 'bg-brand-forest text-white'
                                : state === 'current'
                                ? 'bg-canvas border-2 border-brand-forest text-brand-forest shadow-[0_0_0_4px_rgba(12,53,32,0.12)]'
                                : 'bg-surface border border-border-hairline text-ink-muted group-hover:border-brand-forest/40'
                            } ${isSelected ? 'scale-110' : 'opacity-90 group-hover:opacity-100'}`}
                          >
                            {state === 'completed' ? (
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            ) : (
                              String(idx + 1).padStart(2, '0')
                            )}
                          </span>

                          <span
                            className={`mt-3 text-xs leading-snug max-w-[130px] transition-colors ${
                              isSelected
                                ? 'font-bold text-brand-forest'
                                : state === 'upcoming'
                                ? 'font-medium text-ink-muted group-hover:text-ink'
                                : 'font-semibold text-ink'
                            }`}
                          >
                            {label}
                          </span>

                          {date && (
                            <span className="mt-0.5 text-[10px] font-mono text-ink-muted tabular-nums">
                              {date}
                            </span>
                          )}

                          <span
                            className={`mt-2 h-0.5 w-6 rounded-full transition-all duration-200 ${
                              isSelected ? 'bg-brand-forest opacity-100' : 'opacity-0'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Focused Stage Detail Drawer */}
                <div className="mt-4 rounded-2xl bg-brand-forest/[0.03] border border-brand-forest/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[11px] font-bold text-brand-forest bg-canvas border border-brand-forest/20 px-2.5 py-0.5 rounded-full tabular-nums">
                        Stage {String(selectedIndex + 1).padStart(2, '0')} of{' '}
                        {String(totalStages).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-forest">
                        {activeState === 'completed'
                          ? 'Completed'
                          : activeState === 'current'
                          ? 'In Progress'
                          : activeState === 'closed'
                          ? 'Closed'
                          : 'Upcoming'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-ink">
                      {activeStep.title || activeStep.label || activeStep.stage}
                    </h3>

                    {(activeStep.description || activeStep.note || activeStep.detail) && (
                      <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
                        {activeStep.description || activeStep.note || activeStep.detail}
                      </p>
                    )}
                  </div>

                  {(activeStep.date || activeStep.timestamp || activeStep.time) && (
                    <div className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas border border-border-hairline/80 text-xs font-mono text-ink-secondary tabular-nums self-start sm:self-center">
                      <Clock className="w-3.5 h-3.5 text-brand-forest" />
                      <span>{activeStep.date || activeStep.timestamp || activeStep.time}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* MOBILE: Clean Stacked Accordion Rows */}
              <div className="md:hidden divide-y divide-border-hairline/70 border-t border-b border-border-hairline/70">
                {steps.map((step, idx) => {
                  const state = normalizeState(step);
                  const isSelected = idx === selectedIndex;
                  const label = step.title || step.label || step.stage || `Stage ${idx + 1}`;
                  const date = step.date || step.timestamp || step.time || '';
                  const desc = step.description || step.note || step.detail || '';

                  return (
                    <div key={step.id || idx} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center font-mono text-[11px] font-bold ${
                              state === 'completed'
                                ? 'bg-brand-forest text-white'
                                : state === 'current'
                                ? 'bg-canvas border-2 border-brand-forest text-brand-forest'
                                : 'bg-surface border border-border-hairline text-ink-muted'
                            }`}
                          >
                            {state === 'completed' ? (
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            ) : (
                              String(idx + 1).padStart(2, '0')
                            )}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-sm truncate ${
                                state === 'upcoming'
                                  ? 'font-medium text-ink-muted'
                                  : 'font-bold text-ink'
                              }`}
                            >
                              {label}
                            </p>
                            {date && (
                              <p className="text-[11px] font-mono text-ink-muted tabular-nums">
                                {date}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${
                            isSelected ? 'rotate-90 text-brand-forest' : ''
                          }`}
                        />
                      </button>

                      {isSelected && desc && (
                        <p className="mt-2.5 pl-10 text-xs text-ink-secondary leading-relaxed">
                          {desc}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ApplicationDetailsPage;