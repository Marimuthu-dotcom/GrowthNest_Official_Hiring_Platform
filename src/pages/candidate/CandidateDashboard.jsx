import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import StatusLabel from '../../components/common/StatusLabel';
import DemoNotice from '../../components/feedback/DemoNotice';
import Button from '../../components/common/Button';
import RecruitmentTimeline from '../../components/recruitment/RecruitmentTimeline';
import { demoCandidateApplications, demoCandidateProfile } from '../../data/mock/candidateData';
import { demoJobs } from '../../data/mock/jobsData';
import { useApp } from '../../context/AppContext';

export function CandidateDashboard() {
  const { savedJobIds } = useApp();
  const activeApps = demoCandidateApplications.filter((a) => a.status !== 'Rejected');
  const interviewCount = demoCandidateApplications.filter((a) => a.status === 'Interview Scheduled').length;
  const featuredTimeline = demoCandidateApplications[0];
  const recommended = demoJobs.slice(1, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Welcome back, {demoCandidateProfile.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Track your active GrowthNest applications, saved roles, and interview schedule.
          </p>
        </div>
        <Link to="/jobs">
          <Button size="sm">
            <span>Explore Roles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>

      <DemoNotice />

      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Applications" value={demoCandidateApplications.length} note="Demo history" />
        <StatCard label="Active Applications" value={activeApps.length} delta="In progress" />
        <StatCard label="Upcoming Interviews" value={interviewCount} delta="Next: Jan 06" />
        <StatCard label="Saved Jobs" value={savedJobIds.length} note="In your shortlist" />
      </div>

      {/* Bento Content Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Completion & Recent Applications */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-canvas gn-hairline rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h2 className="text-base font-semibold text-ink">Profile completion</h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Add portfolio links and project notes to keep your profile ready.
                </p>
              </div>
              <span className="font-mono text-lg font-bold text-brand-forest tabular-nums">
                {demoCandidateProfile.profileCompletion}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-muted overflow-hidden mb-4">
              <div
                className="h-full bg-brand-kelly rounded-full"
                style={{ width: `${demoCandidateProfile.profileCompletion}%` }}
              />
            </div>
            <Link to="/candidate/profile" className="text-xs font-semibold text-brand-forest hover:underline">
              Complete your profile
            </Link>
          </div>

          <div className="bg-canvas gn-hairline rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border-hairline flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">Recent applications</h2>
              <Link to="/candidate/applications" className="text-xs font-semibold text-brand-forest hover:underline">
                View all
              </Link>
            </div>
            <div className="divide-y divide-border-hairline">
              {demoCandidateApplications.map((app) => (
                <Link
                  key={app.id}
                  to={`/candidate/applications/${app.id}`}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{app.jobTitle}</p>
                    <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                      {app.reference} · Applied {app.appliedDate}
                    </p>
                  </div>
                  <StatusLabel status={app.status} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recruitment Journey Preview */}
        <div className="lg:col-span-5 bg-canvas gn-hairline rounded-2xl p-6">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-semibold text-ink">Active timeline preview</h2>
              <p className="text-xs text-ink-muted mt-0.5">{featuredTimeline.jobTitle}</p>
            </div>
            <Link
              to={`/candidate/applications/${featuredTimeline.id}`}
              className="text-xs font-semibold text-brand-forest hover:underline shrink-0"
            >
              Details
            </Link>
          </div>
          <RecruitmentTimeline steps={featuredTimeline.timeline.slice(0, 4)} />
        </div>
      </div>

      {/* Recommended Opportunities */}
      <div className="bg-canvas gn-hairline rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-ink">Recommended roles</h2>
          <Link to="/jobs" className="text-xs font-semibold text-brand-forest hover:underline">
            Browse all
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommended.map((job) => (
            <div key={job.id} className="p-4 rounded-xl bg-surface gn-hairline flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-brand-forest mb-1">{job.department_name}</p>
                <h3 className="text-sm font-semibold text-ink">{job.title}</h3>
                <p className="text-xs text-ink-muted mt-1">
                  {job.location} · {job.work_mode} · {job.experience_range}
                </p>
              </div>
              <Link to={`/jobs/${job.id}`} className="text-xs font-semibold text-brand-forest hover:underline">
                View role details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CandidateDashboard;
