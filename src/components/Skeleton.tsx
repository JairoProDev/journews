interface SkeletonProps {
  className?: string;
  animate?: boolean;
}

export function Skeleton({ className = "", animate = true }: SkeletonProps) {
  const animateClass = animate ? "animate-pulse" : "";
  return <div className={`bg-[var(--border)] rounded ${animateClass} ${className}`} />;
}

export function MediaSkeleton({ aspectRatio = "aspect-[16/9]" }: { aspectRatio?: string }) {
  return (
    <div className={`${aspectRatio} bg-[var(--border)] rounded-lg overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--border)] via-[var(--bg-elev)] to-[var(--border)] animate-shimmer bg-[length:200%_100%]" />
    </div>
  );
}

export function TextSkeleton({ lines = 3, width = "w-full" }: { lines?: number; width?: string }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton 
          key={i}
          className={`h-4 ${i === lines - 1 ? 'w-3/4' : width}`}
        />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="border border-[var(--border)] bg-[var(--bg-elev)] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="px-4 pb-3">
        <Skeleton className="h-5 w-full mb-3" />
        <MediaSkeleton />
      </div>
      
      {/* Footer */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 mb-3">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <div className="flex justify-between">
          <div className="flex gap-6">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
    </div>
  );
}
