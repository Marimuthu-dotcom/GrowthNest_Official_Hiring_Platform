import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  Clock,
  MapPin,
  Search,
  Sparkles,
  Trash2,
  Wifi,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { demoJobs } from '../../data/mock/jobsData';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';

export function SavedJobsPage() {
  const { savedJobIds, toggleSavedJob, notify } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const allSavedJobs = demoJobs.filter((j) => savedJobIds.includes(j.id));
  const savedJobs = allSavedJobs.filter((job) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      job.title.toLowerCase().includes(q) ||
      job.department_name?.toLowerCase().includes(q) ||
      job.location?.toLowerCase().includes(q) ||
      job.work_mode?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              Saved jobs
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-forest/10 text-brand-forest tabular-nums">
              <Bookmark className="w-3 h-3 fill-current" />
              {allSavedJobs.length} Saved
            </span>
          </div>
          <p className="text-sm text-ink-secondary mt-1">
            Compare and manage the opportunities you bookmarked while browsing GrowthNest Careers.
          </p>
        </div>

        <Button
          size="sm"
          variant="secondary"
          className="!rounded-full px-4 gap-2 shrink-0"
          onClick={() => navigate('/candidate/jobs')}
        >
          <span>Explore more roles</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Quick Filter Bar */}
      {allSavedJobs.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-canvas rounded-2xl border border-border-hairline/80 p-3 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter saved roles by title, team, or location..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface text-sm text-ink placeholder:text-ink-muted border border-transparent focus:border-brand-forest/40 focus:bg-canvas focus:outline-none transition-colors"
            />
          </div>
          <p className="text-xs text-ink-muted px-2 tabular-nums">
            Showing <strong className="text-ink">{savedJobs.length}</strong> of{' '}
            <strong className="text-ink">{allSavedJobs.length}</strong> bookmarked{' '}
            {allSavedJobs.length === 1 ? 'role' : 'roles'}
          </p>
        </div>
      )}

      {/* Empty State or Modern Card Grid */}
      {allSavedJobs.length === 0 ? (
        <div className="bg-canvas rounded-2xl border border-border-hairline/80 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
          <EmptyState
            title="No saved jobs yet"
            description="Bookmark roles from Explore Jobs so you can compare and revisit them here."
            actionLabel="Explore Open Roles"
            onAction={() => navigate('/candidate/jobs')}
          />
        </div>
      ) : savedJobs.length === 0 ? (
        <div className="bg-canvas rounded-2xl border border-border-hairline/80 p-8 text-center">
          <p className="text-sm font-semibold text-ink">No saved roles match &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-2 text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedJobs.map((job) => (
            <div
              key={job.id}
              className="group relative bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(12,53,32,0.08)] hover:border-brand-forest/30 transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              {/* Subtle Hover Accent Bar */}
              <div className="h-1 bg-linear-to-r from-brand-forest via-brand-kelly to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="space-y-3">
                  {/* Badges Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/10 text-brand-forest">
                        <Sparkles className="w-3 h-3" />
                        {job.department_name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-surface border border-border-hairline text-ink-secondary">
                        {job.employment_type}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        toggleSavedJob(job.id);
                        notify(`Removed "${job.title}" from saved jobs.`, 'info');
                      }}
                      title="Remove from saved"
                      aria-label={`Remove ${job.title} from saved jobs`}
                      className="p-1.5 rounded-lg text-brand-forest bg-brand-forest/10 hover:bg-status-danger-bg hover:text-status-danger transition-colors cursor-pointer shrink-0"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  {/* Title */}
                  <h2
                    onClick={() => navigate(`/candidate/jobs/${job.id}`)}
                    className="text-lg font-bold text-ink group-hover:text-brand-forest transition-colors cursor-pointer leading-snug"
                  >
                    {job.title}
                  </h2>

                  {/* Metadata Chips */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface">
                      <MapPin className="w-3.5 h-3.5 text-brand-forest" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface">
                      <Wifi className="w-3.5 h-3.5 text-brand-forest" />
                      {job.work_mode}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-brand-forest" />
                      {job.experience_range || job.experience_level}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {job.summary}
                  </p>

                  {/* Skill Pills (if present on job object) */}
                  {job.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {job.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-surface border border-border-hairline/70 text-ink-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-border-hairline/70 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      toggleSavedJob(job.id);
                      notify(`Removed "${job.title}" from saved jobs.`, 'info');
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-status-danger hover:bg-status-danger-bg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="!rounded-full px-4"
                      onClick={() => navigate(`/candidate/jobs/${job.id}`)}
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </Button>
                    <Button
                      size="sm"
                      className="!rounded-full px-4 gap-1.5 shadow-sm"
                      onClick={() => navigate(`/candidate/apply/${job.id}`)}
                    >
                      <span>Apply</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedJobsPage;