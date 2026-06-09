export function SkeletonStates() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-[1440px]">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-foreground">Component States</h1>
          <p className="text-muted-foreground mt-1">
            Skeleton loading states for Shadcn Admin
          </p>
        </div>

        <div className="space-y-12">
          {/* Section 1: Dashboard Skeleton */}
          <section>
            <div className="mb-4">
              <h2 className="text-foreground">1. Dashboard Skeleton</h2>
              <p className="text-muted-foreground text-sm mt-1">
                4 KPI cards + 2 chart cards
              </p>
            </div>
            <div className="space-y-6">
              {/* KPI Cards Grid */}
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <div className="space-y-3">
                      <div className="h-4 w-24 animate-shimmer rounded bg-muted"></div>
                      <div className="h-8 w-32 animate-shimmer rounded bg-muted"></div>
                      <div className="h-3 w-20 animate-shimmer rounded bg-muted"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Cards */}
              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <div className="space-y-4">
                      <div className="h-5 w-40 animate-shimmer rounded bg-muted"></div>
                      <div className="h-[300px] w-full animate-shimmer rounded bg-muted"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: Table Skeleton */}
          <section>
            <div className="mb-4">
              <h2 className="text-foreground">2. Table Skeleton (User List)</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Toolbar + 10 table rows with alternating brightness
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card">
              {/* Toolbar */}
              <div className="border-b border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-80 animate-shimmer rounded bg-muted"></div>
                  <div className="h-9 w-24 animate-shimmer rounded bg-muted"></div>
                  <div className="h-9 w-24 animate-shimmer rounded bg-muted"></div>
                  <div className="h-9 w-24 animate-shimmer rounded bg-muted"></div>
                </div>
              </div>

              {/* Table Header */}
              <div className="border-b border-border bg-muted/30 px-4 py-3">
                <div className="grid grid-cols-5 gap-4">
                  <div className="h-4 w-20 animate-shimmer rounded bg-muted"></div>
                  <div className="h-4 w-24 animate-shimmer rounded bg-muted"></div>
                  <div className="h-4 w-16 animate-shimmer rounded bg-muted"></div>
                  <div className="h-4 w-20 animate-shimmer rounded bg-muted"></div>
                  <div className="h-4 w-24 animate-shimmer rounded bg-muted"></div>
                </div>
              </div>

              {/* Table Rows */}
              <div>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <div
                    key={i}
                    className={`border-b border-border px-4 py-4 ${
                      i % 2 === 0 ? "bg-muted/5" : ""
                    }`}
                  >
                    <div className="grid grid-cols-5 gap-4">
                      <div className="h-4 w-full animate-shimmer rounded bg-muted"></div>
                      <div className="h-4 w-full animate-shimmer rounded bg-muted"></div>
                      <div className="h-4 w-3/4 animate-shimmer rounded bg-muted"></div>
                      <div className="h-4 w-2/3 animate-shimmer rounded bg-muted"></div>
                      <div className="h-4 w-5/6 animate-shimmer rounded bg-muted"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 3: Ticket Detail Skeleton */}
          <section>
            <div className="mb-4">
              <h2 className="text-foreground">3. Ticket Detail Skeleton</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Left column: title + badges + comments | Right column: info card
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="col-span-2 space-y-6">
                {/* Title and Badges */}
                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="space-y-4">
                    <div className="h-7 w-3/4 animate-shimmer rounded bg-muted"></div>
                    <div className="flex gap-2">
                      <div className="h-6 w-20 animate-shimmer rounded-full bg-muted"></div>
                      <div className="h-6 w-24 animate-shimmer rounded-full bg-muted"></div>
                      <div className="h-6 w-16 animate-shimmer rounded-full bg-muted"></div>
                    </div>
                  </div>
                </div>

                {/* Comment Bubbles */}
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 animate-shimmer rounded-full bg-muted"></div>
                        <div className="space-y-2">
                          <div className="h-4 w-32 animate-shimmer rounded bg-muted"></div>
                          <div className="h-3 w-24 animate-shimmer rounded bg-muted"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 w-full animate-shimmer rounded bg-muted"></div>
                        <div className="h-4 w-full animate-shimmer rounded bg-muted"></div>
                        <div className="h-4 w-2/3 animate-shimmer rounded bg-muted"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="col-span-1">
                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="space-y-4">
                    <div className="h-5 w-32 animate-shimmer rounded bg-muted"></div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="space-y-1">
                          <div className="h-3 w-20 animate-shimmer rounded bg-muted"></div>
                          <div className="h-4 w-full animate-shimmer rounded bg-muted"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: User Detail Skeleton */}
          <section>
            <div className="mb-4">
              <h2 className="text-foreground">4. User Detail Skeleton</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Left panel: avatar + info lines | Right panel: tabs + form rows
              </p>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {/* Left Panel */}
              <div className="col-span-1">
                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="space-y-6">
                    {/* Avatar */}
                    <div className="flex justify-center">
                      <div className="h-24 w-24 animate-shimmer rounded-full bg-muted"></div>
                    </div>
                    {/* Info Lines */}
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="space-y-1">
                          <div className="h-3 w-16 animate-shimmer rounded bg-muted"></div>
                          <div className="h-4 w-full animate-shimmer rounded bg-muted"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel */}
              <div className="col-span-3">
                <div className="rounded-lg border border-border bg-card">
                  {/* Tab Bar */}
                  <div className="border-b border-border p-4">
                    <div className="flex gap-6">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="h-4 w-20 animate-shimmer rounded bg-muted"
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Form Rows */}
                  <div className="p-6">
                    <div className="space-y-6">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="h-4 w-24 animate-shimmer rounded bg-muted"></div>
                            <div className="h-10 w-full animate-shimmer rounded bg-muted"></div>
                          </div>
                          <div className="space-y-2">
                            <div className="h-4 w-24 animate-shimmer rounded bg-muted"></div>
                            <div className="h-10 w-full animate-shimmer rounded bg-muted"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
