import { Inbox } from 'lucide-react';
import Button from './Button';

export function EmptyState({ title, description, actionLabel, onAction, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 bg-surface rounded-2xl gn-hairline">
      <div className="w-11 h-11 rounded-xl bg-canvas gn-hairline flex items-center justify-center text-brand-forest mb-4">
        <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-ink mb-1.5">{title}</h3>
      <p className="text-sm text-ink-muted max-w-sm mb-5 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
