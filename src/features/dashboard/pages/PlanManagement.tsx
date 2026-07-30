import { useEffect, useState } from "react";
import { Plus, RefreshCw, WalletCards, Zap } from "lucide-react";
import { EmptyState } from "@components/EmptyState";
import { TableSkeleton } from "@components/Skeletons";
import { Button } from "@components/ui/button";
import { useToast } from "@components/ToastProvider";
import { ApiError, PlanItem, adminApi, formatCurrency } from "@lib/admin-api";
import { PlanEditorDialog } from "./PlanEditorDialog";

const describeSuperSwipes = (plan: PlanItem) => {
  const perDay = plan.features?.superLikesPerDay;

  if (typeof perDay !== "number") return "—";
  if (perDay === -1) return "Unlimited";
  if (perDay === 0) return "Off";

  return `${perDay} / day`;
};

export function PlanManagement() {
  const { showToast } = useToast();
  const [plans, setPlans] = useState<PlanItem[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<PlanItem | null>(null);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [list, nextStats] = await Promise.all([adminApi.plans(), adminApi.planStats()]);
      setPlans(list.plans);
      setStats(nextStats);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load plans");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const toggle = async (plan: PlanItem) => {
    try {
      await adminApi.togglePlan(plan._id, !plan.isActive);
      showToast("success", "Plan updated", plan.isActive ? "Plan deactivated." : "Plan activated.");
      await load();
    } catch (err) {
      showToast("error", "Action failed", err instanceof ApiError ? err.message : "Could not update plan");
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Subscription Plans</h1>
          <p className="mt-1 text-sm text-muted-foreground">Monitor plans, Stripe price IDs, subscriber counts, and revenue by tier.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={load}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button
            onClick={() => {
              setEditingPlan(null);
              setEditorOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            New plan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {[
          ["Plans", stats?.overview?.total ?? 0],
          ["Active", stats?.overview?.active ?? 0],
          ["Subscriptions", (stats?.subscriptions ?? []).reduce((sum: number, item: any) => sum + (item.subscriberCount ?? 0), 0)],
          ["Monthly revenue", formatCurrency((stats?.revenue ?? []).reduce((sum: number, item: any) => sum + (item.monthlyRevenue ?? 0), 0))],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card p-4">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold">{typeof value === "number" ? value.toLocaleString() : value}</div>
          </div>
        ))}
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {loading ? (
          <TableSkeleton rows={8} />
        ) : plans.length === 0 ? (
          <EmptyState icon={WalletCards} title="No plans found" description="Create plans in the backend to expose subscription options." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Plan</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Tier</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Price</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="h-3 w-3" />
                      Super swipes
                    </span>
                  </th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Subscribers</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Stripe price</th>
                  <th className="px-4 py-3 text-right text-xs uppercase text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((plan) => (
                  <tr key={plan._id} className="border-b border-border/50">
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium">{plan.displayName || plan.name}</div>
                      <div className="text-xs text-muted-foreground">{plan.description}</div>
                    </td>
                    <td className="px-4 py-3 text-sm capitalize">{plan.tier}</td>
                    <td className="px-4 py-3 font-mono text-sm">
                      {formatCurrency(plan.price, plan.currency?.toUpperCase() || "USD")} / {plan.interval}
                    </td>
                    <td className="px-4 py-3 font-mono text-sm">{describeSuperSwipes(plan)}</td>
                    <td className="px-4 py-3 font-mono text-sm">{(plan.subscriberCount ?? 0).toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{plan.stripePriceId}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingPlan(plan);
                            setEditorOpen(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button size="sm" variant={plan.isActive ? "outline" : "default"} onClick={() => toggle(plan)}>
                          {plan.isActive ? "Deactivate" : "Activate"}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <PlanEditorDialog
        open={editorOpen}
        plan={editingPlan}
        onClose={() => setEditorOpen(false)}
        onSaved={load}
      />
    </div>
  );
}
