import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, ArrowRight } from 'lucide-react';
import { fetchJobById, fetchJobs } from '../../services/jobService';
import { useApp } from '../../context/AppContext';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import JobCard from '../../components/jobs/JobCard';
import DemoNotice from '../../components/feedback/DemoNotice';

export function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { demoRole, isJobSaved, toggleSavedJob, setIntendedRoute, notify } = useApp();
  const [job, setJob] = useState(null);
  const [related, setRelated] = useState([]);
  const [source, setSource] = useState('loading');
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 animate-pulse space-y-6">
        <div className="h-4 w-32 bg-surface-muted rounded" />
        <div className="h-10 w-2/3 bg-surface-muted rounded" />
        <div className="h-40 w-full bg-surface-muted rounded-2xl" />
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
          onAction={() => navigate('/jobs')}
        />
      </div>
    );
  }

  const saved = isJobSaved(job.id);

  return (
    <div className="bg-surface min-h-[80vh]">
      <div className="bg-canvas border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-forest mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all roles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink-muted mb-3">
            <span className="text-brand-forest font-semibold">{job.department_name}</span>
            <span aria-hidden="true">·</span>
            <span>{job.employment_type}</span>
            <span aria-hidden="true">·</span>
            <span>{job.work_mode}</span>
            {source === 'demo' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-brand-ochre-dark">Demo listing</span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-3">
            {job.title}
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary max-w-3xl">
            {job.location} · {job.experience_range || job.experience_level} · Posted {job.posted_date}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Details */}
          <div className="lg:col-span-8 space-y-8 bg-canvas gn-hairline rounded-2xl p-6 sm:p-10">
            <section>
              <h2 className="text-xl font-semibold text-ink mb-3">Role overview</h2>
              <p className="text-[15px] text-ink-secondary leading-relaxed">{job.overview}</p>
            </section>

            {job.responsibilities?.length > 0 && (
              <section className="pt-6 border-t border-border-hairline">
                <h2 className="text-xl font-semibold text-ink mb-3">Responsibilities</h2>
                <ul className="space-y-2.5 text-[15px] text-ink-secondary list-disc pl-5 leading-relaxed">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {job.required_qualifications?.length > 0 && (
              <section className="pt-6 border-t border-border-hairline">
                <h2 className="text-xl font-semibold text-ink mb-3">Required qualifications</h2>
                <ul className="space-y-2.5 text-[15px] text-ink-secondary list-disc pl-5 leading-relaxed">
                  {job.required_qualifications.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {job.preferred_qualifications?.length > 0 && (
              <section className="pt-6 border-t border-border-hairline">
                <h2 className="text-xl font-semibold text-ink mb-3">Preferred qualifications</h2>
                <ul className="space-y-2.5 text-[15px] text-ink-secondary list-disc pl-5 leading-relaxed">
                  {job.preferred_qualifications.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {job.skills?.length > 0 && (
              <section className="pt-6 border-t border-border-hairline">
                <h2 className="text-xl font-semibold text-ink mb-3">Key skills</h2>
                <p className="text-sm text-ink-secondary">
                  {job.skills.join(' · ')}
                </p>
              </section>
            )}

            <DemoNotice message="In Phase 1, selecting Apply Now routes you to the demonstration single-page application preview. Real database submissions and AWS S3 resume uploads are deferred to Phase 2." />
          </div>

          {/* Sticky Summary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-canvas gn-hairline rounded-2xl p-6 space-y-6">
            <div>
              <h2 className="text-base font-semibold text-ink mb-4">Position summary</h2>
              <dl className="space-y-3 text-sm divide-y divide-border-hairline">
                <div className="flex justify-between gap-4 pt-1">
                  <dt className="text-ink-muted">Department</dt>
                  <dd className="font-medium text-ink text-right">{job.department_name}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-ink-muted">Location</dt>
                  <dd className="font-medium text-ink text-right">{job.location}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-ink-muted">Work mode</dt>
                  <dd className="font-medium text-ink text-right">{job.work_mode}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-ink-muted">Type</dt>
                  <dd className="font-medium text-ink text-right">{job.employment_type}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-ink-muted">Experience</dt>
                  <dd className="font-medium text-ink text-right tabular-nums">{job.experience_range || job.experience_level}</dd>
                </div>
                {job.deadline && (
                  <div className="flex justify-between gap-4 pt-3">
                    <dt className="text-ink-muted">Apply by</dt>
                    <dd className="font-medium text-ink text-right tabular-nums">{job.deadline}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="space-y-2.5 pt-2">
              <Button className="w-full" size="lg" onClick={handleApply}>
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => {
                  toggleSavedJob(job.id);
                  notify(saved ? 'Removed from saved jobs.' : 'Saved to your job list.', 'info');
                }}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current text-brand-forest' : ''}`} />
                <span>{saved ? 'Saved' : 'Save Role'}</span>
              </Button>
            </div>
          </aside>
        </div>

        {/* Related Opportunities */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border-hairline">
            <h2 className="text-2xl font-bold text-ink mb-6">Related opportunities</h2>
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
