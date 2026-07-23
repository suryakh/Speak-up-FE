type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`skeleton rounded-lg ${className}`}
      aria-hidden
    />
  );
}

export function MessageSkeleton() {
  return (
    <div className="flex flex-col gap-6 px-4 py-6" aria-label="Loading messages">
      <div className="flex justify-end">
        <Skeleton className="h-16 w-2/3 max-w-md rounded-2xl" />
      </div>
      <div className="flex justify-start">
        <Skeleton className="h-32 w-3/4 max-w-lg rounded-2xl" />
      </div>
      <div className="flex justify-end">
        <Skeleton className="h-12 w-1/2 max-w-sm rounded-2xl" />
      </div>
    </div>
  );
}

export function ConversationSkeleton() {
  return (
    <div className="space-y-2 px-3" aria-label="Loading conversations">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-10 w-full rounded-lg" />
      ))}
    </div>
  );
}
