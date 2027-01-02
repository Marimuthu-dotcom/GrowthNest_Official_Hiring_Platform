import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FileText,
  SearchCheck,
  CheckCircle2,
  MessageSquare,
  Award,
  Rocket,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import Button from '../../components/common/Button';

const processStages = [
  {
    step: '01',
    title: 'Discover opportunities',
    timing: 'Self-paced',
    summary:
      'Browse open software, design, QA, data, and internship roles without needing an account.',
    detail: 'Filter by department, experience level, work mode, and location to find your fit.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Submit an application',
    timing: 'Single-page form',
    summary:
      'Provide contact info, education, skills, portfolio links, and resume in one clear view.',
    detail: 'No redundant multi-page forms — you receive an instant confirmation once submitted.',
    icon: FileText,
  },
  {
    step: '03',
    title: 'Application review',
    timing: 'Manual HR review',
    summary:
      'Hiring leads evaluate fundamentals, relevant projects, and role alignment carefully.',
    detail: 'Every submission is read by a person on our team rather than filtered out automatically.',
    icon: SearchCheck,
  },
  {
    step: '04',
    title: 'Shortlisting',
    timing: 'Email / portal update',
    summary:
      'Shortlisted candidates receive details about the upcoming interview conversation.',
    detail: 'Clear expectations and scheduling options are shared directly with you.',
    icon: CheckCircle2,
  },
  {
    step: '05',
    title: 'Interview discussions',
    timing: 'Direct & structured',
    summary:
      'Practical discussions focused on real-world problem solving, collaboration, and code quality.',
    detail: 'Depending on the role, this may include a focused offline assessment or live walkthrough.',
    icon: MessageSquare,
  },
  {
    step: '06',
    title: 'Final decision',
    timing: 'Transparent outcome',
    summary:
      'Selected candidates move toward offer details; others receive clear, respectful closure.',
    detail: 'We aim to keep communication prompt so you are never left guessing.',
    icon: Award,
  },
  {
    step: '07',
    title: 'Onboarding',
    timing: 'Guided ramp-up',
    summary:
      'Structured setup with mentors, repository walkthroughs, and initial scoped deliverables.',
    detail: 'Start contributing smoothly with clear documentation and peer support from week one.',
    icon: Rocket,
  },
];

const processPrinciples = [
  {
    icon: ShieldCheck,
    label: 'Human-led review',
    text: 'Every application is evaluated manually by our hiring team.',
  },
  {
    icon: Clock,
    label: 'Clear updates',
    text: 'Track real status changes inside your portal once you apply.',
  },
];

export function ProcessPage() {
  return (
    <div className="bg-surface min-h-[85vh]">
      {/* Top Editorial Header */}
      <section className="bg-canvas border-b border-border-hairline py-14 lg:py-20">
        <div className="w-full mx-auto px-5 sm:px-8">
          <div className="w-full">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-forest mb-3">
              Hiring Process
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-4">
              Transparent from first click to day one.
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              Every role follows a structured, respectful 7-stage hiring flow designed so candidates always know what to expect.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Guide */}
      <section className="w-full mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Sticky Summary & Quick Info */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-canvas gn-hairline rounded-2xl p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold text-brand-forest mb-2">
                07 STAGES · PUBLIC GUIDE
              </p>
              <h2 className="font-display text-xl font-bold text-ink mb-2">
                How hiring works
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                This overview outlines our standard process. Once you submit an application, you can track your personal stage inside the Candidate Portal.
              </p>

              <div className="space-y-3 pt-5 border-t border-border-hairline">
                {processPrinciples.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-lg bg-surface border border-border-hairline flex items-center justify-center text-brand-forest shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">{item.label}</p>
                        <p className="text-xs text-ink-muted leading-snug mt-0.5">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact CTA Card */}
            <div className="bg-brand-forest text-white rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron mb-1.5">
                Ready to start?
              </p>
              <p className="text-sm text-white/85 leading-relaxed mb-5">
                Explore open roles across engineering, design, QA, data, and internships.
              </p>
              <Link to="/jobs" className="block">
                <Button className="w-full justify-center bg-brand-saffron text-ink hover:bg-white border-transparent">
                  <span>Browse Opportunities</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </aside>

          {/* RIGHT: Neutral 7-Step Process Timeline */}
          <div className="lg:col-span-8">
            <ol className="relative space-y-4">
              {/* Vertical connecting guide line */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute left-7 top-8 bottom-8 w-px border-l border-dashed border-brand-forest/30"
              />

              {processStages.map((stage) => {
                const Icon = stage.icon;
                return (
                  <li
                    key={stage.step}
                    className="group relative bg-canvas gn-hairline rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:border-brand-forest/40 hover:shadow-sm"
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      {/* Neutral Numbered Icon Marker */}
                      <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-surface border border-border-hairline flex items-center justify-center text-brand-forest shrink-0 transition-colors duration-200 group-hover:bg-brand-forest group-hover:text-white group-hover:border-brand-forest">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="font-mono text-xs font-semibold text-brand-ochre-dark tabular-nums">
                            STAGE {stage.step} OF 07
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-surface text-ink-secondary text-[11px] font-medium border border-border-hairline">
                            {stage.timing}
                          </span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight mb-1.5 group-hover:text-brand-forest transition-colors">
                          {stage.title}
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed mb-2">
                          {stage.summary}
                        </p>
                        <p className="text-xs text-ink-muted leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProcessPage;