export function StatCard({ label, value, delta, note }) {
  return (
    <div className="bg-canvas gn-hairline rounded-2xl p-5 flex flex-col justify-between">
      <p className="text-xs font-medium text-ink-muted mb-2">{label}</p>
      <p className="text-2xl sm:text-3xl font-display font-bold text-ink tabular-nums tracking-tight">
        {value}
      </p>
      {(delta || note) && (
        <div className="mt-2.5 text-xs text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-0.5">
          {delta && <span className="font-medium text-brand-forest">{delta}</span>}
          {delta && note && <span aria-hidden="true">·</span>}
          {note && <span>{note}</span>}
        </div>
      )}
    </div>
  );
}

export default StatCard;
