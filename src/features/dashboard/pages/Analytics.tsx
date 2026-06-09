import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { RefreshCw } from "lucide-react";
import { Button } from "@components/ui/button";
import { DashboardSkeleton } from "@components/Skeletons";
import { ApiError, adminApi } from "@lib/admin-api";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-1 font-mono text-2xl font-bold">{typeof value === "number" ? value.toLocaleString() : value}</div>
    </div>
  );
}

function normalized(items: any[] = []) {
  return items.map((item) => ({
    name: typeof item._id === "object" ? Object.values(item._id).join(" / ") : String(item._id ?? "unknown"),
    count: item.count,
  }));
}

export function Analytics() {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [users, matches, subscriptions, engagement] = await Promise.all([
        adminApi.userAnalytics(),
        adminApi.matchAnalytics(),
        adminApi.subscriptionAnalytics(),
        adminApi.engagementAnalytics(),
      ]);
      setData({ users, matches, subscriptions, engagement });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  if (loading) return <DashboardSkeleton />;

  const roleData = normalized(data.users?.distribution?.byRole);
  const tierData = normalized(data.users?.distribution?.byTier);
  const matchStatusData = normalized(data.matches?.distribution?.byStatus);
  const messageTypeData = normalized(data.engagement?.messages?.byType);

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground">Live distribution and engagement metrics across Koilink.</p>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 md:gap-4">
        <Stat label="Average match score" value={Number(data.matches?.metrics?.averageScore ?? 0).toFixed(1)} />
        <Stat label="Churn rate" value={`${data.subscriptions?.metrics?.churnRate ?? "0.00"}%`} />
        <Stat label="Conversion rate" value={`${data.subscriptions?.metrics?.conversionRate ?? "0.00"}%`} />
        <Stat label="Daily active users" value={data.engagement?.activeUsers?.daily ?? 0} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 md:gap-6">
        {[
          ["Users by role", roleData],
          ["Users by tier", tierData],
          ["Matches by status", matchStatusData],
          ["Messages by type", messageTypeData],
        ].map(([title, chartData]) => (
          <div key={title as string} className="rounded-lg border border-border bg-card p-4 md:p-6">
            <h2 className="mb-4 text-lg font-bold">{title as string}</h2>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData as any[]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
