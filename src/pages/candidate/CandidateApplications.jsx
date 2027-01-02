import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Search,
  Sparkles,
} from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateApplications } from '../../data/mock/candidateData';

const statuses = [
  'All',
  'Interview Scheduled',
  'Under Review',
  'Shortlisted',
  'Selected',
  'Rejected',
];

const STAGE_LABELS = ['Applied', 'Review', 'Shortlist', 'Interview', 'Selected'];

function getStageMeta(status) {
  switch (status) {
    case 'Interview Scheduled':
      return { stage: 4, label: 'Interview', closed: false };
    case 'Shortlisted':
      return { stage: 3, label: 'Shortlisted', closed: false };
    case 'Selected':
      return { stage: 5, label: 'Selected', closed: false };
    case 'Rejected':
      return { stage: 0, label: 'Archived', closed: true };
    case 'Under Review':
    default:
      return { stage: 2, label: 'Under Review', closed: false };
  }
}

export function CandidateApplications() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const tabRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  const statusCounts = useMemo(() => {
    const counts = { All: demoCandidateApplications.length };
    statuses.slice(1).forEach((st) => {
      counts[st] = demoCandidateApplications.filter((a) => a.status === st).length;
    });
    return counts;
  }, []);

  const activeCount = useMemo(
    () => demoCandidateApplications.filter((a) => a.status !== 'Rejected').length,
    []
  );

  const interviewCount = statusCounts['Interview Scheduled'] || 0;

  useEffect(() => {
    const activeIndex = statuses.indexOf(filter);
    const activeEl = tabRefs.current[activeIndex];
    if (activeEl) {
      setPillStyle({
        left: activeEl.offsetLeft,
        top: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
        opacity: 1,
      });
    }
  }, [filter, statusCounts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demoCandidateApplications.filter((a) => {
      const matchesStatus = filter === 'All' || a.status === filter;
      const matchesQuery =
        !q ||
        a.jobTitle.toLowerCase().includes(q) ||
        a.department?.toLowerCase().includes(q) ||
        a.reference?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="space-y-6 pb-8">
      {/* Top Bar Banner with .lottie on the Right (Green & Neutral only) */}
      <div className="relative overflow-hidden rounded-2xl border border-border-hairline/80 bg-linear-to-r from-canvas via-canvas to-emerald-50/70 shadow-[0_1px_3px_rgba(0,0,0,0.03)] px-6 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 min-w-0 flex-1">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/10 text-brand-forest mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Application Tracker</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                My applications
              </h1>
              <p className="text-sm text-ink-secondary mt-1 max-w-xl">
                Review the live status, stage progress, and latest hiring update for every
                GrowthNest role you applied to.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-border-hairline/70 text-xs font-medium text-ink-secondary">
                <FileText className="w-3.5 h-3.5 text-brand-forest" />
                <strong className="text-ink tabular-nums">
                  {demoCandidateApplications.length}
                </strong>{' '}
                Total
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50/80 border border-brand-forest/15 text-xs font-medium text-brand-forest">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <strong className="tabular-nums">{activeCount}</strong> Active
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-forest text-white text-xs font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <strong className="tabular-nums">{interviewCount}</strong> Interview
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-center shrink-0 w-36 h-36 lg:w-44 lg:h-44">
            <DotLottieReact
              src="/assets/animations/Resume.lottie"
              loop
              autoplay
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      <DemoNotice />

      {/* Animated Sliding Filter Tabs + Search */}
      <div className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex flex-wrap items-center gap-1.5">
          <span
            aria-hidden="true"
            style={{
              transform: `translate(${pillStyle.left}px, ${pillStyle.top}px)`,
              width: `${pillStyle.width}px`,
              height: `${pillStyle.height}px`,
              opacity: pillStyle.opacity,
            }}
            className="absolute left-0 top-0 rounded-xl bg-brand-forest shadow-sm pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />

          {statuses.map((st, idx) => {
            const isActive = filter === st;
            const count = statusCounts[st] ?? 0;
            return (
              <button
                key={st}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setFilter(st)}
                className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap active:scale-[0.97] ${
                  isActive ? 'text-white' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span>{st}</span>
                <span
                  className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-surface-muted text-ink-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or ref ID..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-surface text-xs text-ink placeholder:text-ink-muted border border-transparent focus:border-brand-forest/40 focus:bg-canvas focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Unique 2-Column Stepped Ticket Grid (Strict Green Palette) */}
      {filtered.length === 0 ? (
        <div className="bg-canvas rounded-2xl border border-border-hairline/80 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
          <EmptyState
            title="No applications found"
            description="Try selecting another status filter or clearing your search query."
            actionLabel="Show all applications"
            onAction={() => {
              setFilter('All');
              setQuery('');
            }}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((app) => {
            const meta = getStageMeta(app.status);

            return (
              <Link
                key={app.id}
                to={`/candidate/applications/${app.id}`}
                className={`group flex flex-col justify-between rounded-2xl border transition-all duration-200 overflow-hidden bg-canvas ${
                  meta.closed
                    ? 'border-border-hairline/70 opacity-85 hover:opacity-100 hover:border-brand-forest/30'
                    : 'border-border-hairline/80 hover:border-brand-forest/40 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(12,53,32,0.07)]'
                }`}
              >
                {/* Top Ticket Content */}
                <div className="p-6 space-y-4 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                        <span className="font-mono tabular-nums font-medium text-ink-secondary">
                          {app.reference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-brand-forest">
                          {app.department}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold text-ink group-hover:text-brand-forest transition-colors leading-snug">
                        {app.jobTitle}
                      </h2>
                    </div>

                    {/* Minimal Stage Counter Tile */}
                    <div
                      className={`shrink-0 px-2.5 py-1.5 rounded-xl text-center border ${
                        meta.closed
                          ? 'bg-surface border-border-hairline text-ink-muted'
                          : 'bg-emerald-50/80 border-brand-forest/15 text-brand-forest'
                      }`}
                    >
                      <span className="block font-mono text-sm font-bold tabular-nums leading-none">
                        {meta.closed ? '—' : `0${meta.stage}`}
                      </span>
                      <span className="block text-[9px] uppercase tracking-wider mt-0.5 font-semibold opacity-75">
                        {meta.closed ? 'Closed' : 'of 05'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {app.lastUpdate}
                  </p>

                  {/* Compact 5-Dot Stepped Stage Rail (Green Only) */}
                  <div className="pt-1">
                    <div className="flex items-center gap-1.5">
                      {STAGE_LABELS.map((stepName, index) => {
                        const stepNum = index + 1;
                        const done = !meta.closed && stepNum <= meta.stage;
                        const current = !meta.closed && stepNum === meta.stage;
                        return (
                          <div key={stepName} className="flex-1 flex flex-col gap-1.5">
                            <span
                              className={`h-1.5 w-full rounded-full transition-colors ${
                                done
                                  ? current
                                    ? 'bg-brand-forest'
                                    : 'bg-brand-forest/45'
                                  : 'bg-surface-muted'
                              }`}
                            />
                            <span
                              className={`text-[10px] truncate ${
                                current
                                  ? 'font-semibold text-brand-forest'
                                  : 'text-ink-muted'
                              }`}
                            >
                              {stepName}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom Ticket Footer */}
                <div className="px-6 py-3.5 bg-surface/50 border-t border-border-hairline/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        meta.closed
                          ? 'bg-surface-muted text-ink-secondary'
                          : 'bg-brand-forest/10 text-brand-forest'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          meta.closed ? 'bg-ink-muted' : 'bg-brand-forest'
                        }`}
                      />
                      {app.status}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-ink-muted tabular-nums">
                      <Clock className="w-3 h-3" />
                      {app.appliedDate}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest group-hover:translate-x-0.5 transition-transform shrink-0">
                    <span>View Timeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default CandidateApplications;