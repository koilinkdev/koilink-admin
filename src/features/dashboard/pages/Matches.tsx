import { useEffect, useState } from "react";
import { Link2, RefreshCw } from "lucide-react";
import { EmptyState } from "@components/EmptyState";
import { TableSkeleton } from "@components/Skeletons";
import { Button } from "@components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { useToast } from "@components/ToastProvider";
import { AdminMatch, ApiError, adminApi, displayUserName, formatDate } from "@lib/admin-api";

const statuses = ["active", "unmatched", "blocked", "expired"];

export function Matches() {
  const { showToast } = useToast();
  const [matches, setMatches] = useState<AdminMatch[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [pagination, setPagination] = useState({ total: 0, limit: 25, offset: 0, hasMore: false });
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [list, nextStats] = await Promise.all([
        adminApi.matches({
          limit: pagination.limit,
          offset: pagination.offset,
          status: status === "all" ? undefined : status,
        }),
        adminApi.matchStats(),
      ]);
      setMatches(list.matches);
      setPagination(list.pagination);
      setStats(nextStats);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load matches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [pagination.limit, pagination.offset, status]);

  const setMatchStatus = async (match: AdminMatch, nextStatus: AdminMatch["status"]) => {
    try {
      await adminApi.updateMatch(match._id, { status: nextStatus });
      showToast("success", "Match updated", `Status changed to ${nextStatus}.`);
      await load();
    } catch (err) {
      showToast("error", "Action failed", err instanceof ApiError ? err.message : "Could not update match");
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Matches</h1>
          <p className="mt-1 text-sm text-muted-foreground">Inspect matchmaking output and moderate active connections.</p>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 md:gap-4">
        {[
          ["Total", stats?.overview?.total ?? 0],
          ["Active", stats?.overview?.active ?? 0],
          ["Unmatched", stats?.overview?.unmatched ?? 0],
          ["New this month", stats?.overview?.newThisMonth ?? 0],
          ["Avg score", Number(stats?.overview?.averageScore ?? 0).toFixed(1)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card p-4">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold">{typeof value === "number" ? value.toLocaleString() : value}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <Select value={status} onValueChange={(value) => { setStatus(value); setPagination((current) => ({ ...current, offset: 0 })); }}>
          <SelectTrigger className="w-full md:w-[180px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {statuses.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {loading ? (
          <TableSkeleton rows={8} />
        ) : matches.length === 0 ? (
          <EmptyState icon={Link2} title="No matches found" description="No matches match the selected status." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[820px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Participants</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Score</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Matched</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {matches.map((match) => (
                  <tr key={match._id} className="border-b border-border/50">
                    <td className="px-4 py-3">
                      <div className="text-sm text-foreground">{displayUserName(match.userId1)}</div>
                      <div className="text-xs text-muted-foreground">{displayUserName(match.userId2)}</div>
                    </td>
                    <td className="px-4 py-3 font-mono text-sm">{match.matchScore ?? "-"}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(match.matchedAt)}</td>
                    <td className="px-4 py-3">
                      <Select value={match.status} onValueChange={(value) => setMatchStatus(match, value as AdminMatch["status"])}>
                        <SelectTrigger className="w-[150px]"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {statuses.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex items-center justify-between border-t border-border p-3">
          <span className="text-sm text-muted-foreground">{pagination.total.toLocaleString()} matches</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={pagination.offset === 0} onClick={() => setPagination((current) => ({ ...current, offset: Math.max(0, current.offset - current.limit) }))}>Previous</Button>
            <Button variant="outline" size="sm" disabled={!pagination.hasMore} onClick={() => setPagination((current) => ({ ...current, offset: current.offset + current.limit }))}>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
