import { useEffect, useMemo, useState } from "react";
import { Activity, Link2, MessageSquare, RefreshCw, Users, WalletCards } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@components/ui/button";
import { DashboardSkeleton } from "@components/Skeletons";
import { ApiError, adminApi, formatCurrency } from "@lib/admin-api";

function StatCard({
  title,
  value,
  detail,
  icon,
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-muted-foreground">{title}</p>
          <p className="font-mono text-2xl font-bold text-foreground md:text-3xl">{value}</p>
          <p className="mt-2 text-xs text-muted-foreground">{detail}</p>
        </div>
        <div className="text-muted-foreground">{icon}</div>
      </div>
    </div>
  );
}

export function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [userAnalytics, setUserAnalytics] = useState<any>(null);
  const [matchAnalytics, setMatchAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [dashboard, users, matches] = await Promise.all([
        adminApi.dashboard(),
        adminApi.userAnalytics(),
        adminApi.matchAnalytics(),
      ]);
      setData(dashboard);
      setUserAnalytics(users);
      setMatchAnalytics(matches);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const registrationTrend = useMemo(
    () =>
      (userAnalytics?.trends?.registration ?? []).map((item: any) => ({
        date: item._id,
        users: item.count,
      })),
    [userAnalytics],
  );

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Koilink Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Live admin overview from users, matches, engagement, and subscriptions.
          </p>
        </div>
        <Button onClick={load} disabled={loading}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 md:gap-4">
        <StatCard
          title="Total Users"
          value={(data?.users?.total ?? 0).toLocaleString()}
          detail={`${(data?.users?.newThisMonth ?? 0).toLocaleString()} new in last 30 days`}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          title="Active Users"
          value={(data?.users?.active ?? 0).toLocaleString()}
          detail={`${data?.users?.growthRate ?? "0.00"}% recent growth`}
          icon={<Activity className="h-5 w-5" />}
        />
        <StatCard
          title="Matches"
          value={(data?.matches?.total ?? 0).toLocaleString()}
          detail={`${data?.matches?.successRate ?? 0}% swipe-to-match rate`}
          icon={<Link2 className="h-5 w-5" />}
        />
        <StatCard
          title="MRR"
          value={formatCurrency(Number(data?.subscriptions?.mrr ?? 0))}
          detail={`${(data?.subscriptions?.active ?? 0).toLocaleString()} active subscriptions`}
          icon={<WalletCards className="h-5 w-5" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 md:gap-6">
        <div className="rounded-lg border border-border bg-card p-4 md:p-6 lg:col-span-3">
          <h2 className="mb-4 text-lg font-bold">Registration Trend</h2>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={registrationTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area dataKey="users" stroke="var(--chart-1)" fill="var(--accent)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <h2 className="mb-4 text-lg font-bold">Engagement</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Total swipes</span>
                <span className="font-mono">{(data?.engagement?.totalSwipes ?? 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Messages</span>
                <span className="font-mono">{(data?.engagement?.totalMessages ?? 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Avg messages per match</span>
                <span className="font-mono">{data?.engagement?.avgMessagesPerMatch ?? 0}</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <h2 className="mb-4 text-lg font-bold">Match Quality</h2>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Average score</p>
                <p className="font-mono text-3xl font-bold">
                  {Number(matchAnalytics?.metrics?.averageScore ?? 0).toFixed(1)}
                </p>
              </div>
              <MessageSquare className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
