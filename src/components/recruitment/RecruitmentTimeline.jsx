import { Check, Clock, X, CircleDot } from 'lucide-react';

export function RecruitmentTimeline({ steps = [] }) {
  return (
    <ol className="relative space-y-6" aria-label="Recruitment timeline">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const isCompleted = step.state === 'completed';
        const isActive = step.state === 'active';
        const isTerminal = step.state === 'terminal';

        const markerClass = isCompleted
          ? 'bg-brand-forest text-white border-brand-forest'
          : isActive
          ? 'bg-brand-saffron text-ink border-brand-ochre'
          : isTerminal
          ? 'bg-status-danger text-white border-status-danger'
          : 'bg-canvas text-ink-muted border-border-strong';

        const Icon = isCompleted ? Check : isActive ? CircleDot : isTerminal ? X : Clock;

        return (
          <li key={`${step.stage}-${index}`} className="relative flex gap-4">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute left-[13px] top-7 -bottom-6 w-px ${
                  isCompleted ? 'bg-brand-forest/50' : 'bg-border-hairline'
                }`}
              />
            )}
            <div
              className={`relative z-10 w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${markerClass}`}
              aria-hidden="true"
            >
              <Icon className="w-3.5 h-3.5 stroke-[2.2]" />
            </div>
            <div className="flex-1 min-w-0 pb-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p
                  className={`text-sm font-semibold ${
                    isTerminal
                      ? 'text-status-danger'
                      : isCompleted || isActive
                      ? 'text-ink'
                      : 'text-ink-muted'
                  }`}
                >
                  {step.stage}
                </p>
                {step.timestamp && (
                  <span className="text-xs text-ink-muted font-mono tabular-nums">
                    {step.timestamp}
                  </span>
                )}
              </div>
              {step.note && (
                <p className="text-[13px] text-ink-secondary mt-1 leading-relaxed">
                  {step.note}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default RecruitmentTimeline;
