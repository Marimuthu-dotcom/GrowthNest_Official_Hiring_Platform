import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'warning'
            ? AlertTriangle
            : Info;
        return (
          <div
            key={toast.id}
            role="status"
            className="flex items-start gap-3 bg-canvas gn-hairline gn-shadow-subtle rounded-xl p-3.5 text-sm text-ink"
          >
            <Icon
              className={`w-4 h-4 mt-0.5 shrink-0 ${
                toast.type === 'success'
                  ? 'text-status-success'
                  : toast.type === 'warning'
                  ? 'text-status-warning'
                  : 'text-brand-forest'
              }`}
              aria-hidden="true"
            />
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-ink-muted hover:text-ink cursor-pointer p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ToastContainer;
