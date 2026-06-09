import { AlertCircle, CheckCircle2, Upload } from "lucide-react";

export function FormValidationStates() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-[1440px]">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-foreground">Form Validation States</h1>
          <p className="text-muted-foreground mt-1">
            Error and success states for form inputs
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Create Ticket Form - Error States */}
          <div>
            <div className="mb-4">
              <h2 className="text-foreground">Error States</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                All fields showing validation errors
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <div className="mb-6">
                <h3 className="text-foreground">Create Support Ticket</h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  Fill out the form below to submit a ticket
                </p>
              </div>

              <form className="space-y-6">
                {/* Subject - Error */}
                <div className="space-y-2">
                  <label className="block text-sm text-foreground">
                    Subject <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-rose-500 bg-background px-3 py-2 text-foreground outline-none ring-1 ring-rose-500 placeholder:text-muted-foreground"
                    placeholder="Brief description of your issue"
                    value=""
                    readOnly
                  />
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>Subject is required</span>
                  </div>
                </div>

                {/* Priority - Error (Pill Group) */}
                <div className="space-y-2">
                  <label className="block text-sm text-foreground">
                    Priority <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground hover:bg-accent"
                    >
                      Low
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground hover:bg-accent"
                    >
                      Medium
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground hover:bg-accent"
                    >
                      High
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground hover:bg-accent"
                    >
                      Urgent
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>Please select a priority</span>
                  </div>
                </div>

                {/* Category - Error (Dropdown) */}
                <div className="space-y-2">
                  <label className="block text-sm text-foreground">
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    className="w-full rounded-lg border border-rose-500 bg-background px-3 py-2 text-muted-foreground outline-none ring-1 ring-rose-500"
                    value=""
                    disabled
                  >
                    <option value="">Select a category...</option>
                    <option value="technical">Technical Issue</option>
                    <option value="billing">Billing</option>
                    <option value="feature">Feature Request</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>Please select a category</span>
                  </div>
                </div>

                {/* Description - Error with character count */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm text-foreground">
                      Description <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-xs text-muted-foreground">4/20</span>
                  </div>
                  <textarea
                    className="w-full rounded-lg border border-rose-500 bg-background px-3 py-2 text-foreground outline-none ring-1 ring-rose-500 placeholder:text-muted-foreground"
                    placeholder="Provide detailed information about your issue"
                    rows={4}
                    value="Test"
                    readOnly
                  />
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>Description must be at least 20 characters</span>
                  </div>
                </div>

                {/* File Attachment - Error */}
                <div className="space-y-2">
                  <label className="block text-sm text-foreground">
                    Attachments
                  </label>
                  <div className="rounded-lg border border-border bg-background p-4">
                    <div className="flex items-center justify-center gap-2 py-4">
                      <Upload className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </span>
                    </div>
                    {/* File Error */}
                    <div className="mt-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-rose-500">
                            screenshot.png
                          </p>
                          <p className="mt-1 text-xs text-rose-500">
                            File exceeds 10MB limit. Max file size is 10MB.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button - Disabled */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    className="h-10 rounded-lg border-2 border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground opacity-50"
                    disabled
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    className="h-10 rounded-lg border-2 border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Success State + Reference */}
          <div className="space-y-8">
            {/* Success State Example */}
            <div>
              <div className="mb-4">
                <h2 className="text-foreground">Success State</h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  Valid input with emerald ring
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="space-y-2">
                  <label className="block text-sm text-foreground">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-lg border border-emerald-500 bg-background px-3 py-2 text-foreground outline-none ring-1 ring-emerald-500 placeholder:text-muted-foreground"
                    placeholder="you@example.com"
                    value="john.doe@company.com"
                    readOnly
                  />
                  <div className="flex items-center gap-1.5 text-xs text-emerald-500">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Valid email address</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Validation Rules Reference */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-foreground">Validation Guidelines</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="mb-2 font-medium text-foreground">
                    Error State
                  </h4>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500">•</span>
                      <span>Border: 1px rose-500 (#F43F5E)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500">•</span>
                      <span>Ring: 1px rose-500</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500">•</span>
                      <span>Error text: 12px (text-xs) rose-500</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500">•</span>
                      <span>Icon: AlertCircle 12px (h-3 w-3)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-medium text-foreground">
                    Success State
                  </h4>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>Border: 1px emerald-500</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>Ring: 1px emerald-500</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>Success text: 12px (text-xs) emerald-500</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>Icon: CheckCircle2 12px (h-3 w-3)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-medium text-foreground">
                    Default State
                  </h4>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>Border: 1px border color (theme)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>Focus ring: 1px ring color (theme)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>No validation message</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Common Error Messages */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-foreground">Common Error Messages</h3>
              <div className="space-y-2 text-xs">
                <div className="rounded bg-muted/30 p-2 text-rose-500">
                  <AlertCircle className="mb-1 inline h-3 w-3" /> Field is
                  required
                </div>
                <div className="rounded bg-muted/30 p-2 text-rose-500">
                  <AlertCircle className="mb-1 inline h-3 w-3" /> Please enter a
                  valid email
                </div>
                <div className="rounded bg-muted/30 p-2 text-rose-500">
                  <AlertCircle className="mb-1 inline h-3 w-3" /> Password must
                  be at least 8 characters
                </div>
                <div className="rounded bg-muted/30 p-2 text-rose-500">
                  <AlertCircle className="mb-1 inline h-3 w-3" /> File size must
                  not exceed 10MB
                </div>
                <div className="rounded bg-muted/30 p-2 text-rose-500">
                  <AlertCircle className="mb-1 inline h-3 w-3" /> Please select
                  an option
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
