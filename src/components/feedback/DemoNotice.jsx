import { Info } from 'lucide-react';

export function DemoNotice({ message, className = '' }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 px-4 py-3 rounded-xl bg-surface border border-border-hairline text-[13px] text-ink-secondary ${className}`}
    >
      <Info className="w-4 h-4 text-brand-ochre-dark shrink-0 mt-0.5" aria-hidden="true" />
      <p className="leading-relaxed">
        {message ||
          'Phase 1 Demonstration Preview — Interactive forms, authentication flows, messages, and records on this screen use local sample data and are not sent to a live server.'}
      </p>
    </div>
  );
}

export default DemoNotice;
