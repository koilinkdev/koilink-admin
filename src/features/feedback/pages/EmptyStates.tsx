import {
  Users,
  DollarSign,
  Ticket,
  CheckCircle,
  Bell,
  FileText,
} from "lucide-react";

export function EmptyStates() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-[1440px]">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-foreground">Empty State Variants</h1>
          <p className="text-muted-foreground mt-1">
            Empty states for list and table views
          </p>
        </div>

        {/* Grid of Empty States */}
        <div className="grid grid-cols-3 gap-6">
          {/* 1. User List Empty */}
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <Users className="mb-4 h-10 w-10 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-bold text-foreground">
                No users found
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Try adjusting your search or filters
              </p>
              <button className="h-10 rounded-lg border-2 border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80">
                Clear Filters
              </button>
            </div>
          </div>

          {/* 2. Revenue Empty */}
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <DollarSign className="mb-4 h-10 w-10 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-bold text-foreground">
                No transactions
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                No transactions for this date range
              </p>
              <button className="h-10 rounded-lg border-2 border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80">
                Change Range
              </button>
            </div>
          </div>

          {/* 3. My Tickets Empty */}
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <Ticket className="mb-4 h-10 w-10 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-bold text-foreground">
                No tickets yet
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Create your first support ticket
              </p>
              <button className="h-10 rounded-lg border-2 border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                + New Ticket
              </button>
            </div>
          </div>

          {/* 4. Ticket Queue Empty */}
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <CheckCircle className="mb-4 h-10 w-10 text-emerald-500" />
              <h3 className="mb-2 text-lg font-bold text-foreground">
                All clear!
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                No open tickets — great work!
              </p>
              <button className="h-10 rounded-lg border-2 border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80">
                ← Back
              </button>
            </div>
          </div>

          {/* 5. Notifications Empty */}
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <Bell className="mb-4 h-10 w-10 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-bold text-foreground">
                All caught up!
              </h3>
              <p className="text-sm text-muted-foreground">
                No new notifications
              </p>
            </div>
          </div>

          {/* 6. Reports Empty */}
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <FileText className="mb-4 h-10 w-10 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-bold text-foreground">
                Select a date range
              </h3>
              <p className="text-sm text-muted-foreground">
                Choose a report type and date range to preview data
              </p>
            </div>
          </div>
        </div>

        {/* Usage Examples Section */}
        <div className="mt-12 rounded-lg border border-border bg-card p-6">
          <h2 className="mb-4 text-foreground">Usage Guidelines</h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <p>
                <strong className="text-foreground">Icons:</strong> 40px size, use text-muted-foreground color (except success states like Ticket Queue which use emerald-500)
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <p>
                <strong className="text-foreground">Title:</strong> 18px (text-lg) bold, text-foreground color
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <p>
                <strong className="text-foreground">Description:</strong> 14px (text-sm), text-muted-foreground color
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <p>
                <strong className="text-foreground">CTA Buttons:</strong> Primary actions use bg-primary, secondary actions use bg-secondary
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <p>
                <strong className="text-foreground">Layout:</strong> Vertically centered content with consistent spacing (mb-4 for icon, mb-2 for title, mb-6 before CTA)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}