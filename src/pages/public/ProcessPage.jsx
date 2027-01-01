import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import RecruitmentTimeline from '../../components/recruitment/RecruitmentTimeline';
import Button from '../../components/common/Button';

const processTimeline = [
  {
    stage: '01. Discover opportunities',
    state: 'completed',
    timestamp: 'Self-paced',
    note: 'Browse open software, design, QA, data, and internship roles without needing an account.',
  },
  {
    stage: '02. Submit an application',
    state: 'completed',
    timestamp: 'Single-page form',
    note: 'Provide contact info, education, skills, portfolio links, and resume in one clear view.',
  },
  {
    stage: '03. Application review',
    state: 'active',
    timestamp: 'Typical review window',
    note: 'Hiring leads evaluate fundamentals, relevant projects, and role alignment carefully.',
  },
  {
    stage: '04. Shortlisting',
    state: 'pending',
    timestamp: 'Email / portal update',
    note: 'Shortlisted candidates receive details about the upcoming interview conversation.',
  },
  {
    stage: '05. Interview discussions',
    state: 'pending',
    timestamp: 'Structured conversations',
    note: 'Practical discussions focused on real-world problem solving, collaboration, and code quality.',
  },
  {
    stage: '06. Final decision',
    state: 'pending',
    timestamp: 'Transparent outcome',
    note: 'Selected candidates move toward offer details; others receive clear, respectful closure.',
  },
  {
    stage: '07. Onboarding',
    state: 'pending',
    timestamp: 'Guided ramp-up',
    note: 'Structured setup with mentors, repository walkthroughs, and initial scoped deliverables.',
  },
];

export function ProcessPage() {
  return (
    <div className="bg-surface min-h-[80vh] py-14 lg:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand-forest mb-3">Hiring Process</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            Transparent from first click to day one.
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            Every role follows a structured, respectful hiring flow designed so candidates always know where their application stands.
          </p>
        </div>

        <div className="bg-canvas gn-hairline rounded-2xl p-6 sm:p-10 mb-10">
          <RecruitmentTimeline steps={processTimeline} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-muted">
            Ready to review open roles?
          </p>
          <Link to="/jobs">
            <Button>
              <span>Browse Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProcessPage;
