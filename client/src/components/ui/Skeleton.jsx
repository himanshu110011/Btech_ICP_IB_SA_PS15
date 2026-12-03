import { cn } from '@/lib/cn';

/**
 * Token-aligned loading skeleton primitive for data-driven screens.
 */
export function Skeleton({ className, ...props }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-sm bg-surface-elevated/80 border border-smoke/5', className)}
      {...props}
    />
  );
}

export function SkeletonCard({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-md border border-smoke/10 bg-surface p-6 space-y-4', className)}
    >
      <Skeleton className="h-44 w-full rounded-sm" />
      <Skeleton className="h-4 w-24 rounded-full" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}

export default Skeleton;
