export function JobCardSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-canvas gn-hairline animate-pulse">
      <div className="h-3.5 w-28 bg-surface-muted rounded mb-3" />
      <div className="h-5 w-3/4 bg-surface-muted rounded mb-2" />
      <div className="h-3.5 w-1/2 bg-surface-muted rounded mb-5" />
      <div className="space-y-2 mb-6">
        <div className="h-3 w-full bg-surface-muted rounded" />
        <div className="h-3 w-5/6 bg-surface-muted rounded" />
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-border-hairline">
        <div className="h-3.5 w-24 bg-surface-muted rounded" />
        <div className="h-8 w-24 bg-surface-muted rounded-lg" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }) {
  return (
    <tr className="border-b border-border-hairline animate-pulse">
      {Array.from({ length: cols }).map((_, idx) => (
        <td key={idx} className="px-4 py-3.5">
          <div className="h-3.5 bg-surface-muted rounded w-3/4" />
        </td>
      ))}
    </tr>
  );
}
