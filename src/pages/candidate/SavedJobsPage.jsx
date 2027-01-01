import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { demoJobs } from '../../data/mock/jobsData';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';

export function SavedJobsPage() {
  const { savedJobIds, toggleSavedJob, notify } = useApp();
  const navigate = useNavigate();
  const savedJobs = demoJobs.filter((j) => savedJobIds.includes(j.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Saved jobs</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Opportunities you bookmarked while browsing GrowthNest Careers.
        </p>
      </div>

      {savedJobs.length === 0 ? (
        <EmptyState
          title="No saved jobs yet"
          description="Bookmark roles from Explore Jobs so you can compare and revisit them here."
          actionLabel="Explore Open Roles"
          onAction={() => navigate('/jobs')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedJobs.map((job) => (
            <div key={job.id} className="bg-canvas gn-hairline rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-brand-forest mb-1.5">
                  {job.department_name} · {job.employment_type}
                </p>
                <h2 className="text-lg font-semibold text-ink">{job.title}</h2>
                <p className="text-xs text-ink-muted mt-1">
                  {job.location} · {job.work_mode} · {job.experience_range}
                </p>
                <p className="text-sm text-ink-secondary mt-3 leading-relaxed">{job.summary}</p>
              </div>
              <div className="pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleSavedJob(job.id);
                    notify(`Removed "${job.title}" from saved jobs.`, 'info');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-status-danger hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={() => navigate(`/jobs/${job.id}`)}>
                    Details
                  </Button>
                  <Button size="sm" onClick={() => navigate(`/candidate/apply/${job.id}`)}>
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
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
