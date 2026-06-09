import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Ban, CheckCircle, RefreshCw } from "lucide-react";
import { Button } from "@components/ui/button";
import { DashboardSkeleton } from "@components/Skeletons";
import { useToast } from "@components/ToastProvider";
import { AdminUser, ApiError, adminApi, displayUserName, formatDate } from "@lib/admin-api";

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/50 py-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="max-w-[60%] text-right text-foreground">{value || "-"}</span>
    </div>
  );
}

export function UserDetail() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    if (!id) return;
    setLoading(true);
    setError("");
    try {
      setData(await adminApi.userDetails(id));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load user");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [id]);

  const user = data?.user as AdminUser | undefined;
  const profile = data?.profile ?? user?.profile;

  const toggleBlock = async () => {
    if (!user) return;
    try {
      if (user.isBlocked) await adminApi.unblockUser(user._id);
      else await adminApi.blockUser(user._id);
      showToast("success", "User updated", user.isBlocked ? "User unblocked." : "User blocked.");
      await load();
    } catch (err) {
      showToast("error", "Action failed", err instanceof ApiError ? err.message : "Could not update user");
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <Link to="/users" className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to users
          </Link>
          <h1 className="text-2xl font-bold md:text-3xl">{displayUserName({ ...user, profile } as AdminUser)}</h1>
          <p className="mt-1 font-mono text-sm text-muted-foreground">{user?.email || user?.phone || user?._id}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={load}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          {user ? (
            <Button variant={user.isBlocked ? "default" : "destructive"} onClick={toggleBlock}>
              {user.isBlocked ? <CheckCircle className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
              {user.isBlocked ? "Unblock" : "Block"}
            </Button>
          ) : null}
        </div>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 md:gap-6">
        <div className="rounded-lg border border-border bg-card p-4 md:p-6">
          <h2 className="mb-3 text-lg font-bold">Account</h2>
          <InfoRow label="Role" value={<span className="capitalize">{user?.role}</span>} />
          <InfoRow label="Tier" value={<span className="capitalize">{user?.subscriptionTier}</span>} />
          <InfoRow label="Active" value={user?.isActive ? "Yes" : "No"} />
          <InfoRow label="Blocked" value={user?.isBlocked ? "Yes" : "No"} />
          <InfoRow label="Email verified" value={user?.emailVerified ? "Yes" : "No"} />
          <InfoRow label="Phone verified" value={user?.phoneVerified ? "Yes" : "No"} />
          <InfoRow label="Joined" value={formatDate(user?.createdAt)} />
          <InfoRow label="Last login" value={formatDate(user?.lastLoginAt)} />
        </div>

        <div className="rounded-lg border border-border bg-card p-4 md:p-6">
          <h2 className="mb-3 text-lg font-bold">Profile</h2>
          <InfoRow label="Display name" value={profile?.displayName} />
          <InfoRow label="Location" value={[profile?.city, profile?.state, profile?.country].filter(Boolean).join(", ")} />
          <InfoRow label="Complete" value={`${profile?.completionPercentage ?? 0}%`} />
          <InfoRow label="Verified" value={profile?.isVerified ? "Yes" : "No"} />
          <InfoRow label="Bio" value={profile?.bio} />
          <InfoRow label="Key data" value={profile?.keyData} />
        </div>

        <div className="rounded-lg border border-border bg-card p-4 md:p-6">
          <h2 className="mb-3 text-lg font-bold">Usage</h2>
          <InfoRow label="Matches" value={(data?.stats?.totalMatches ?? 0).toLocaleString()} />
          <InfoRow label="Swipes" value={(data?.stats?.totalSwipes ?? 0).toLocaleString()} />
          <InfoRow label="Account age" value={`${data?.stats?.accountAge ?? 0} days`} />
          <InfoRow label="Subscription status" value={String(data?.subscription?.status ?? "-")} />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4 md:p-6">
        <h2 className="mb-4 text-lg font-bold">Recent Matches</h2>
        {(data?.recentMatches ?? []).length === 0 ? (
          <p className="text-sm text-muted-foreground">No recent matches.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[680px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Match</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Score</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {data.recentMatches.map((match: any) => (
                  <tr key={match._id} className="border-b border-border/50">
                    <td className="px-4 py-3 text-sm">{displayUserName(match.userId1)} / {displayUserName(match.userId2)}</td>
                    <td className="px-4 py-3 text-sm capitalize">{match.status}</td>
                    <td className="px-4 py-3 font-mono text-sm">{match.matchScore ?? "-"}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(match.matchedAt)}</td>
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
