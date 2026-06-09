export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-border bg-card p-4"
          >
            <div className="h-3 w-24 animate-shimmer rounded"></div>
            <div className="mt-3 h-8 w-32 animate-shimmer rounded"></div>
            <div className="mt-2 h-3 w-20 animate-shimmer rounded"></div>
          </div>
        ))}
      </div>

      {/* Chart Skeletons */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="h-4 w-32 animate-shimmer rounded"></div>
          <div className="mt-6 h-[200px] animate-shimmer rounded"></div>
        </div>
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="h-4 w-32 animate-shimmer rounded"></div>
          <div className="mt-6 h-[200px] animate-shimmer rounded"></div>
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <div className="rounded-lg border border-border bg-card">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="h-4 w-48 animate-shimmer rounded"></div>
          <div className="h-9 w-24 animate-shimmer rounded"></div>
        </div>
      </div>

      {/* Table Rows */}
      <div className="divide-y divide-border">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4">
            <div className="h-10 w-10 animate-shimmer rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 animate-shimmer rounded"></div>
              <div className="h-3 w-48 animate-shimmer rounded"></div>
            </div>
            <div className="h-6 w-16 animate-shimmer rounded-full"></div>
            <div className="h-4 w-24 animate-shimmer rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <div className="h-8 w-64 animate-shimmer rounded"></div>
          <div className="h-4 w-48 animate-shimmer rounded"></div>
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-24 animate-shimmer rounded"></div>
          <div className="h-9 w-24 animate-shimmer rounded"></div>
        </div>
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4 rounded-lg border border-border bg-card p-6">
          <div className="h-5 w-32 animate-shimmer rounded"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-24 animate-shimmer rounded"></div>
                <div className="h-4 w-full animate-shimmer rounded"></div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-lg border border-border bg-card p-6">
          <div className="h-5 w-32 animate-shimmer rounded"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-24 animate-shimmer rounded"></div>
                <div className="h-4 w-full animate-shimmer rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
