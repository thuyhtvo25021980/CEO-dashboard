export function SkeletonCard({ className = '' }) {
  return (
    <div className={`bg-surface-card rounded-xl border border-border-subtle p-5 ${className}`}>
      <div className="skeleton-shimmer h-3 w-24 rounded mb-3" />
      <div className="skeleton-shimmer h-7 w-32 rounded mb-2" />
      <div className="skeleton-shimmer h-3 w-20 rounded" />
    </div>
  );
}

export function SkeletonChart({ className = '' }) {
  return (
    <div className={`bg-surface-card rounded-xl border border-border-subtle p-5 ${className}`}>
      <div className="skeleton-shimmer h-4 w-40 rounded mb-4" />
      <div className="skeleton-shimmer h-48 w-full rounded" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex gap-4 py-3">
      <div className="skeleton-shimmer h-4 flex-1 rounded" />
      <div className="skeleton-shimmer h-4 w-20 rounded" />
      <div className="skeleton-shimmer h-4 w-16 rounded" />
    </div>
  );
}
