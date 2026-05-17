/**
 * SkeletonCard — shimmer placeholder while notes are loading.
 */

function SkeletonLine({ className = "" }) {
  return (
    <div
      className={`rounded-md dark:bg-ink-700/60 bg-ink-200/60 animate-pulse ${className}`}
    />
  );
}

function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3">
      <SkeletonLine className="h-4 w-3/4" />
      <SkeletonLine className="h-3 w-full" />
      <SkeletonLine className="h-3 w-5/6" />
      <SkeletonLine className="h-3 w-2/3" />
      <SkeletonLine className="h-2.5 w-24 mt-1" />
    </div>
  );
}

export default function SkeletonList({ count = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
