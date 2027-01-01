import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import RecruitmentTimeline from '../../components/recruitment/RecruitmentTimeline';
import StatusLabel from '../../components/common/StatusLabel';
import EmptyState from '../../components/common/EmptyState';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateApplications } from '../../data/mock/candidateData';

export function ApplicationDetailsPage() {
  const { appId } = useParams();
  const application = demoCandidateApplications.find((a) => a.id === appId);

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

  return (
    <div className="space-y-6 max-w-4xl">
      <Link
        to="/candidate/applications"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-forest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to applications</span>
      </Link>

      <div className="bg-canvas gn-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-ink-muted tabular-nums mb-2">
            Reference {application.reference} · Applied {application.appliedDate}
          </p>
          <h1 className="text-2xl font-bold text-ink">{application.jobTitle}</h1>
          <p className="text-sm text-ink-secondary mt-1">
            {application.department} · {application.location}
          </p>
        </div>
        <StatusLabel status={application.status} />
      </div>

      <DemoNotice message="Timeline stages and timestamps are demonstration records illustrating how real status history will appear once connected to MySQL in Phase 2." />

      <div className="bg-canvas gn-hairline rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-ink mb-6">Recruitment timeline</h2>
        <RecruitmentTimeline steps={application.timeline} />
      </div>
    </div>
  );
}

export default ApplicationDetailsPage;
