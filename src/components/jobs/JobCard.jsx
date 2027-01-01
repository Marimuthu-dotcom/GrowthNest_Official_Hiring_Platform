import { Link } from 'react-router-dom';
import { Bookmark, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';

export function JobCard({ job, expanded = false, onToggleExpand, showExpand = false }) {
  const { isJobSaved, toggleSavedJob, notify } = useApp();
  const saved = isJobSaved(job.id);

  const handleSave = (e) => {
    e.stopPropagation();
    toggleSavedJob(job.id);
    notify(saved ? `Removed "${job.title}" from saved jobs.` : `Saved "${job.title}" to your list.`, 'info');
  };

  return (
    <article className="bg-canvas gn-hairline gn-shadow-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="text-xs font-medium text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-brand-forest font-semibold">{job.department_name}</span>
            <span aria-hidden="true">·</span>
            <span>{job.employment_type}</span>
          </div>
          <button
            type="button"
            onClick={handleSave}
            aria-label={saved ? `Unsave ${job.title}` : `Save ${job.title}`}
            aria-pressed={saved}
            className={`p-1.5 -mt-1 -mr-1 rounded-lg transition-colors cursor-pointer ${
              saved
                ? 'text-brand-forest bg-surface-muted'
                : 'text-ink-muted hover:text-ink hover:bg-surface'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <h3 className="text-lg font-semibold text-ink leading-snug mb-2">
          <Link to={`/jobs/${job.id}`} className="hover:text-brand-forest transition-colors">
            {job.title}
          </Link>
        </h3>

        <div className="text-[13px] text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-1 mb-4">
          <span>{job.location}</span>
          <span aria-hidden="true">·</span>
          <span>{job.work_mode}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{job.experience_range || job.experience_level}</span>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed mb-4">
          {job.summary}
        </p>

        {job.skills?.length > 0 && (
          <p className="text-xs text-ink-muted mb-5">
            {job.skills.slice(0, 4).join(' · ')}
          </p>
        )}

        {expanded && (
          <div className="pt-4 pb-5 border-t border-border-hairline space-y-4 text-sm text-ink-secondary">
            <p className="leading-relaxed">{job.overview}</p>
            {job.responsibilities?.length > 0 && (
              <div>
                <h4 className="font-semibold text-ink mb-2 text-[13px]">Key responsibilities</h4>
                <ul className="space-y-1.5 list-disc pl-5 text-[13px]">
                  {job.responsibilities.slice(0, 3).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-border-hairline flex items-center justify-between gap-3 mt-auto">
        <span className="text-xs text-ink-muted tabular-nums">
          Posted {job.posted_date}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {showExpand && onToggleExpand && (
            <Button variant="ghost" size="sm" onClick={onToggleExpand}>
              {expanded ? (
                <>
                  <span>Less</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <span>Quick View</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </Button>
          )}
          <Link to={`/jobs/${job.id}`}>
            <Button variant="secondary" size="sm">
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default JobCard;
