import { useEffect, useState } from "react";
import { Bell, RefreshCw, Send } from "lucide-react";
import { EmptyState } from "@components/EmptyState";
import { TableSkeleton } from "@components/Skeletons";
import { Button } from "@components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { useToast } from "@components/ToastProvider";
import { ApiError, SystemAlert, adminApi, formatDate } from "@lib/admin-api";

export function Notifications() {
  const { showToast } = useToast();
  const [stats, setStats] = useState<any>(null);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [targetRole, setTargetRole] = useState("all");
  const [priority, setPriority] = useState("normal");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [nextStats, alertList] = await Promise.all([adminApi.notificationStats(), adminApi.alerts({ limit: 25 })]);
      setStats(nextStats);
      setAlerts(alertList.alerts);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const broadcast = async () => {
    try {
      await adminApi.broadcastNotification({
        targetRole,
        targetTier: "all",
        type: "system",
        title,
        message,
        priority,
      });
      showToast("success", "Notification sent", "Broadcast delivered to matching active users.");
      setTitle("");
      setMessage("");
      await load();
    } catch (err) {
      showToast("error", "Broadcast failed", err instanceof ApiError ? err.message : "Could not send notification");
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Notifications and Alerts</h1>
          <p className="mt-1 text-sm text-muted-foreground">Broadcast system messages and review alert activity.</p>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 md:gap-6">
        <div className="rounded-lg border border-border bg-card p-4 md:p-6 lg:col-span-1">
          <h2 className="mb-4 text-lg font-bold">Broadcast</h2>
          <div className="space-y-3">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Title"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
            />
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Message"
              rows={5}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
            />
            <div className="grid grid-cols-2 gap-2">
              <Select value={targetRole} onValueChange={setTargetRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["all", "investor", "company", "broker", "admin"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["low", "normal", "high"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={broadcast} disabled={!title.trim() || !message.trim()} className="w-full">
              <Send className="h-4 w-4" />
              Send broadcast
            </Button>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {[
              ["Total notifications", stats?.overview?.total ?? 0],
              ["Unread", stats?.overview?.unread ?? 0],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-border bg-card p-4">
                <div className="text-sm text-muted-foreground">{label}</div>
                <div className="mt-1 font-mono text-2xl font-bold">{Number(value).toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card">
            {loading ? (
              <TableSkeleton rows={6} />
            ) : alerts.length === 0 ? (
              <EmptyState icon={Bell} title="No system alerts" description="No alerts have been configured yet." />
            ) : (
              <div className="overflow-x-auto">
                <table className="table-unified w-full min-w-[720px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Alert</th>
                      <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Target</th>
                      <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Priority</th>
                      <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alerts.map((alert) => (
                      <tr key={alert._id} className="border-b border-border/50">
                        <td className="px-4 py-3">
                          <div className="text-sm font-medium">{alert.title}</div>
                          <div className="text-xs text-muted-foreground">{alert.message}</div>
                        </td>
                        <td className="px-4 py-3 text-sm">{alert.targetRole} / {alert.targetTier}</td>
                        <td className="px-4 py-3 text-sm capitalize">{alert.priority}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(alert.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
