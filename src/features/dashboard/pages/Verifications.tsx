import { useEffect, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";
import { EmptyState } from "@components/EmptyState";
import { TableSkeleton } from "@components/Skeletons";
import { Button } from "@components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { useToast } from "@components/ToastProvider";
import { ApiError, VerificationRequest, adminApi, displayUserName, formatDate } from "@lib/admin-api";

const statuses = ["pending", "approved", "rejected"];

export function Verifications() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState<VerificationRequest[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [pagination, setPagination] = useState({ total: 0, limit: 25, offset: 0, hasMore: false });
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [list, nextStats] = await Promise.all([
        adminApi.verifications({
          limit: pagination.limit,
          offset: pagination.offset,
          status: status === "all" ? undefined : status,
        }),
        adminApi.verificationStats(),
      ]);
      setRequests(list.requests);
      setPagination(list.pagination);
      setStats(nextStats);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load verifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [pagination.limit, pagination.offset, status]);

  const review = async (request: VerificationRequest, nextStatus: "approved" | "rejected") => {
    try {
      await adminApi.reviewVerification(request._id, nextStatus);
      showToast("success", "Verification reviewed", `Request ${nextStatus}.`);
      await load();
    } catch (err) {
      showToast("error", "Review failed", err instanceof ApiError ? err.message : "Could not review request");
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Verification Review</h1>
          <p className="mt-1 text-sm text-muted-foreground">Approve or reject profile verification requests.</p>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 md:gap-4">
        {[
          ["Total", stats?.overview?.total ?? 0],
          ["Pending", stats?.overview?.pending ?? 0],
          ["Approved", stats?.overview?.approved ?? 0],
          ["Rejected", stats?.overview?.rejected ?? 0],
          ["Verified profiles", stats?.overview?.verifiedProfiles ?? 0],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card p-4">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold">{Number(value).toLocaleString()}</div>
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
        ) : requests.length === 0 ? (
          <EmptyState icon={ShieldCheck} title="No verification requests" description="There are no requests in this queue." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[820px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">User</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Type</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Submitted</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-right text-xs uppercase text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request._id} className="border-b border-border/50">
                    <td className="px-4 py-3 text-sm">{displayUserName(request.userId as any)}</td>
                    <td className="px-4 py-3 text-sm capitalize">{request.type ?? "-"}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(request.createdAt)}</td>
                    <td className="px-4 py-3 text-sm capitalize">{request.status}</td>
                    <td className="px-4 py-3 text-right">
                      {request.status === "pending" ? (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" onClick={() => review(request, "approved")}>Approve</Button>
                          <Button size="sm" variant="destructive" onClick={() => review(request, "rejected")}>Reject</Button>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">Reviewed {formatDate(request.reviewedAt)}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
