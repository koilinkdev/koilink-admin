import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { RefreshCw } from "lucide-react";
import { Button } from "@components/ui/button";
import { DashboardSkeleton } from "@components/Skeletons";
import { ApiError, adminApi, formatCurrency } from "@lib/admin-api";

export function Revenue() {
  const [subscriptionAnalytics, setSubscriptionAnalytics] = useState<any>(null);
  const [planStats, setPlanStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [subscriptions, plans] = await Promise.all([adminApi.subscriptionAnalytics(), adminApi.planStats()]);
      setSubscriptionAnalytics(subscriptions);
      setPlanStats(plans);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load revenue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const revenueByPlan = useMemo(
    () =>
      (planStats?.revenue ?? []).map((item: any) => ({
        plan: item.planName,
        monthlyRevenue: item.monthlyRevenue,
        annualRevenue: item.annualRevenue,
        subscribers: item.subscriberCount,
      })),
    [planStats],
  );

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Revenue</h1>
          <p className="mt-1 text-sm text-muted-foreground">Subscription revenue based on active backend plan and subscription records.</p>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
        <div className="rounded-lg border border-border bg-card p-4 md:p-6">
          <div className="text-sm text-muted-foreground">MRR</div>
          <div className="mt-1 font-mono text-3xl font-bold">{formatCurrency(subscriptionAnalytics?.revenue?.mrr ?? 0)}</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 md:p-6">
          <div className="text-sm text-muted-foreground">ARR</div>
          <div className="mt-1 font-mono text-3xl font-bold">{formatCurrency(subscriptionAnalytics?.revenue?.arr ?? 0)}</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 md:p-6">
          <div className="text-sm text-muted-foreground">Total tracked</div>
          <div className="mt-1 font-mono text-3xl font-bold">{formatCurrency(subscriptionAnalytics?.revenue?.total ?? 0)}</div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4 md:p-6">
        <h2 className="mb-4 text-lg font-bold">Revenue by Plan</h2>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByPlan}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="plan" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="monthlyRevenue" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="p-4 md:p-6">
          <h2 className="text-lg font-bold">Plan Revenue Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="table-unified w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Plan</th>
                <th className="px-4 py-3 text-right text-xs uppercase text-muted-foreground">Subscribers</th>
                <th className="px-4 py-3 text-right text-xs uppercase text-muted-foreground">Monthly</th>
                <th className="px-4 py-3 text-right text-xs uppercase text-muted-foreground">Annualized</th>
              </tr>
            </thead>
            <tbody>
              {revenueByPlan.map((row: any) => (
                <tr key={row.plan} className="border-b border-border/50">
                  <td className="px-4 py-3 text-sm">{row.plan}</td>
                  <td className="px-4 py-3 text-right font-mono text-sm">{row.subscribers.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-mono text-sm">{formatCurrency(row.monthlyRevenue)}</td>
                  <td className="px-4 py-3 text-right font-mono text-sm">{formatCurrency(row.annualRevenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
