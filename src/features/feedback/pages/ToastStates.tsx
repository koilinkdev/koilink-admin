import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react";

export function ToastStates() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-[1440px]">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-foreground">Toast Notification States</h1>
          <p className="text-muted-foreground mt-1">
            All 4 toast variants with progress bars
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Left Column - Preview */}
          <div>
            <div className="mb-4">
              <h2 className="text-foreground">Preview</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                Toast stack positioned at bottom-right (16px gap)
              </p>
            </div>

            {/* Toast Container - Bottom Right */}
            <div className="relative h-[600px] rounded-lg border border-border bg-card">
              <div className="absolute bottom-4 right-4 flex w-80 flex-col gap-4">
                {/* Toast 1 - Success */}
                <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                  <div className="flex items-start gap-3 px-4 py-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        User created successfully
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Freeman Dicki has been added.
                      </p>
                    </div>
                    <button className="shrink-0 text-muted-foreground hover:text-foreground">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-0.5 w-full bg-emerald-500/20">
                    <div className="h-full w-3/4 animate-toast-progress bg-emerald-500"></div>
                  </div>
                </div>

                {/* Toast 2 - Error */}
                <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                  <div className="flex items-start gap-3 px-4 py-3">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        Export failed
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Unable to generate CSV. Please try again.
                      </p>
                    </div>
                    <button className="shrink-0 text-muted-foreground hover:text-foreground">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-0.5 w-full bg-rose-500/20">
                    <div className="h-full w-1/2 animate-toast-progress bg-rose-500"></div>
                  </div>
                </div>

                {/* Toast 3 - Warning */}
                <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                  <div className="flex items-start gap-3 px-4 py-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        API limit approaching
                      </p>
                      <p className="text-xs text-muted-foreground">
                        8,420 / 10,000 calls used (84%)
                      </p>
                    </div>
                    <button className="shrink-0 text-muted-foreground hover:text-foreground">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-0.5 w-full bg-amber-500/20">
                    <div className="h-full w-[84%] animate-toast-progress bg-amber-500"></div>
                  </div>
                </div>

                {/* Toast 4 - Info */}
                <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                  <div className="flex items-start gap-3 px-4 py-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        Ticket #T-1049 updated
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Status changed to In Progress by Sarah Kim
                      </p>
                    </div>
                    <button className="shrink-0 text-muted-foreground hover:text-foreground">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-0.5 w-full bg-blue-500/20">
                    <div className="h-full w-1/4 animate-toast-progress bg-blue-500"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Individual Examples & Specs */}
          <div className="space-y-6">
            <div>
              <div className="mb-4">
                <h2 className="text-foreground">Individual Examples</h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  Each toast variant isolated
                </p>
              </div>

              <div className="space-y-4">
                {/* Success Toast */}
                <div>
                  <p className="mb-2 text-xs font-medium text-emerald-500">
                    SUCCESS
                  </p>
                  <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                    <div className="flex items-start gap-3 px-4 py-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          User created successfully
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Freeman Dicki has been added.
                        </p>
                      </div>
                      <button className="shrink-0 text-muted-foreground hover:text-foreground">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="h-0.5 w-full bg-emerald-500/20">
                      <div className="h-full w-3/4 bg-emerald-500"></div>
                    </div>
                  </div>
                </div>

                {/* Error Toast */}
                <div>
                  <p className="mb-2 text-xs font-medium text-rose-500">
                    ERROR
                  </p>
                  <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                    <div className="flex items-start gap-3 px-4 py-3">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Export failed
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Unable to generate CSV. Please try again.
                        </p>
                      </div>
                      <button className="shrink-0 text-muted-foreground hover:text-foreground">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="h-0.5 w-full bg-rose-500/20">
                      <div className="h-full w-1/2 bg-rose-500"></div>
                    </div>
                  </div>
                </div>

                {/* Warning Toast */}
                <div>
                  <p className="mb-2 text-xs font-medium text-amber-500">
                    WARNING
                  </p>
                  <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                    <div className="flex items-start gap-3 px-4 py-3">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          API limit approaching
                        </p>
                        <p className="text-xs text-muted-foreground">
                          8,420 / 10,000 calls used (84%)
                        </p>
                      </div>
                      <button className="shrink-0 text-muted-foreground hover:text-foreground">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="h-0.5 w-full bg-amber-500/20">
                      <div className="h-full w-[84%] bg-amber-500"></div>
                    </div>
                  </div>
                </div>

                {/* Info Toast */}
                <div>
                  <p className="mb-2 text-xs font-medium text-blue-500">INFO</p>
                  <div className="w-80 overflow-hidden rounded-lg border border-border bg-[#18181B] shadow-lg">
                    <div className="flex items-start gap-3 px-4 py-3">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Ticket #T-1049 updated
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Status changed to In Progress by Sarah Kim
                        </p>
                      </div>
                      <button className="shrink-0 text-muted-foreground hover:text-foreground">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="h-0.5 w-full bg-blue-500/20">
                      <div className="h-full w-1/4 bg-blue-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Specifications */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-foreground">Toast Specifications</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Width:</strong> 320px fixed
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Background:</strong> #18181B (elevated)
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Border:</strong> 1px border color
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Radius:</strong> 8px (rounded-lg)
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Padding:</strong> 12px 16px (px-4 py-3)
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Icon:</strong> 20px (h-5 w-5)
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Title:</strong> 14px (text-sm) font-medium
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Description:</strong> 12px (text-xs) text-muted-foreground
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Progress Bar:</strong> 2px height (h-0.5), 5s animation
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-foreground">•</span>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Stack Gap:</strong> 16px between toasts
                  </p>
                </div>
              </div>
            </div>

            {/* Color Reference */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-foreground">Color Variants</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-emerald-500"></div>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Success:</strong> emerald-500
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-rose-500"></div>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Error:</strong> rose-500
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-amber-500"></div>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Warning:</strong> amber-500
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-blue-500"></div>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Info:</strong> blue-500
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
