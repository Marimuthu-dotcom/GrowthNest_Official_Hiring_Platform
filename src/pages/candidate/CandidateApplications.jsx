import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatusLabel from '../../components/common/StatusLabel';
import EmptyState from '../../components/common/EmptyState';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateApplications } from '../../data/mock/candidateData';

const statuses = ['All', 'Interview Scheduled', 'Under Review', 'Shortlisted', 'Selected', 'Rejected'];

export function CandidateApplications() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return demoCandidateApplications;
    return demoCandidateApplications.filter((a) => a.status === filter);
  }, [filter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">My applications</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Review the status and latest hiring update for every GrowthNest role you applied to.
        </p>
      </div>

      <DemoNotice />

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-canvas gn-hairline rounded-xl w-fit">
        {statuses.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              filter === st
                ? 'bg-brand-forest text-white'
                : 'text-ink-secondary hover:bg-surface hover:text-ink'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No applications in this status"
          description="Select another status filter or explore open roles to start a new preview application."
          actionLabel="Show all applications"
          onAction={() => setFilter('All')}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => (
            <div
              key={app.id}
              className="bg-canvas gn-hairline rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                  <span className="font-mono tabular-nums">{app.reference}</span>
                  <span aria-hidden="true">·</span>
                  <span>{app.department}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Applied {app.appliedDate}</span>
                </div>
                <h2 className="text-base font-semibold text-ink">{app.jobTitle}</h2>
                <p className="text-sm text-ink-secondary">{app.lastUpdate}</p>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                <StatusLabel status={app.status} />
                <Link
                  to={`/candidate/applications/${app.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:underline whitespace-nowrap"
                >
                  <span>View Timeline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CandidateApplications;
