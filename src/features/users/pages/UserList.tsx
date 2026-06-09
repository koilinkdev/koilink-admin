import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { MoreHorizontal, RefreshCw, Search, Users } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { EmptyState } from "@components/EmptyState";
import { TableSkeleton } from "@components/Skeletons";
import { Button } from "@components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { useToast } from "@components/ToastProvider";
import { AdminUser, ApiError, adminApi, displayUserName, formatDate } from "@lib/admin-api";

const roleOptions = ["investor", "company", "broker", "admin"];
const tierOptions = ["free", "basic", "premium", "enterprise"];

function statusOf(user: AdminUser) {
  if (user.isBlocked) return "blocked";
  if (!user.isActive) return "inactive";
  return "active";
}

function StatusBadge({ user }: { user: AdminUser }) {
  const status = statusOf(user);
  const styles = {
    active: "bg-primary/10 text-primary",
    blocked: "bg-destructive/10 text-destructive",
    inactive: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium uppercase ${styles[status]}`}>
      {status}
    </span>
  );
}

export function UserList() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [pagination, setPagination] = useState({ total: 0, limit: 25, offset: 0, hasMore: false });
  const [stats, setStats] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [tier, setTier] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const query = useMemo(
    () => ({
      limit: pagination.limit,
      offset: pagination.offset,
      search,
      role: role === "all" ? undefined : role,
      status: status === "all" ? undefined : status,
      subscriptionTier: tier === "all" ? undefined : tier,
    }),
    [pagination.limit, pagination.offset, role, search, status, tier],
  );

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [list, nextStats] = await Promise.all([adminApi.users(query), adminApi.userStats()]);
      setUsers(list.users);
      setPagination(list.pagination);
      setStats(nextStats);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = window.setTimeout(() => void load(), 250);
    return () => window.clearTimeout(id);
  }, [query]);

  const refreshAfterAction = async (message: string) => {
    showToast("success", "User updated", message);
    await load();
  };

  const toggleBlock = async (user: AdminUser) => {
    try {
      if (user.isBlocked) {
        await adminApi.unblockUser(user._id);
        await refreshAfterAction("The user can access Koilink again.");
      } else {
        await adminApi.blockUser(user._id);
        await refreshAfterAction("The user has been blocked.");
      }
    } catch (err) {
      showToast("error", "Action failed", err instanceof ApiError ? err.message : "Could not update user");
    }
  };

  const deactivate = async (user: AdminUser) => {
    try {
      await adminApi.deactivateUser(user._id);
      await refreshAfterAction("The user has been deactivated.");
    } catch (err) {
      showToast("error", "Action failed", err instanceof ApiError ? err.message : "Could not deactivate user");
    }
  };

  const page = Math.floor(pagination.offset / pagination.limit) + 1;
  const pageCount = Math.max(1, Math.ceil(pagination.total / pagination.limit));

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Users</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review accounts, roles, profiles, subscriptions, and access status.
          </p>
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
          ["Blocked", stats?.overview?.blocked ?? 0],
          ["Premium", stats?.overview?.premium ?? 0],
          ["New this month", stats?.overview?.newThisMonth ?? 0],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card p-4">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold">{Number(value).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => {
              setPagination((current) => ({ ...current, offset: 0 }));
              setSearch(event.target.value);
            }}
            placeholder="Search by email or phone"
            className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <Select value={role} onValueChange={(value) => { setRole(value); setPagination((current) => ({ ...current, offset: 0 })); }}>
          <SelectTrigger className="w-full md:w-[150px]"><SelectValue placeholder="Role" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            {roleOptions.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={(value) => { setStatus(value); setPagination((current) => ({ ...current, offset: 0 })); }}>
          <SelectTrigger className="w-full md:w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="active">active</SelectItem>
            <SelectItem value="blocked">blocked</SelectItem>
            <SelectItem value="inactive">inactive</SelectItem>
          </SelectContent>
        </Select>
        <Select value={tier} onValueChange={(value) => { setTier(value); setPagination((current) => ({ ...current, offset: 0 })); }}>
          <SelectTrigger className="w-full md:w-[150px]"><SelectValue placeholder="Tier" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All tiers</SelectItem>
            {tierOptions.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {loading ? (
          <TableSkeleton rows={8} />
        ) : users.length === 0 ? (
          <EmptyState icon={Users} title="No users found" description="No Koilink users match the current filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[920px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Tier</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Profile</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Joined</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-border/50 hover:bg-accent/30">
                    <td className="px-4 py-3">
                      <button className="text-left" onClick={() => navigate(`/users/${user._id}`)}>
                        <div className="text-sm font-medium text-foreground">{displayUserName(user)}</div>
                        <div className="font-mono text-xs text-muted-foreground">{user.email || user.phone || user._id}</div>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-sm capitalize">{user.role}</td>
                    <td className="px-4 py-3 text-sm capitalize">{user.subscriptionTier}</td>
                    <td className="px-4 py-3 text-sm">
                      {user.profile?.completionPercentage ?? 0}% complete
                      {user.profile?.isVerified ? <span className="ml-2 text-primary">Verified</span> : null}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(user.createdAt)}</td>
                    <td className="px-4 py-3"><StatusBadge user={user} /></td>
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                          <button className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                          <DropdownMenu.Content className="z-50 min-w-[180px] rounded-md border border-border bg-popover p-1 shadow-lg" align="end">
                            <DropdownMenu.Item className="cursor-pointer rounded-md px-3 py-2 text-sm outline-none hover:bg-accent" onSelect={() => navigate(`/users/${user._id}`)}>
                              View profile
                            </DropdownMenu.Item>
                            <DropdownMenu.Item className="cursor-pointer rounded-md px-3 py-2 text-sm outline-none hover:bg-accent" onSelect={() => toggleBlock(user)}>
                              {user.isBlocked ? "Unblock user" : "Block user"}
                            </DropdownMenu.Item>
                            <DropdownMenu.Separator className="my-1 h-px bg-border" />
                            <DropdownMenu.Item className="cursor-pointer rounded-md px-3 py-2 text-sm text-destructive outline-none hover:bg-accent" onSelect={() => deactivate(user)}>
                              Deactivate
                            </DropdownMenu.Item>
                          </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                      </DropdownMenu.Root>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border p-3 sm:flex-row">
          <span className="text-sm text-muted-foreground">
            Page {page} of {pageCount} · {pagination.total.toLocaleString()} users
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={pagination.offset === 0} onClick={() => setPagination((current) => ({ ...current, offset: Math.max(0, current.offset - current.limit) }))}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={!pagination.hasMore} onClick={() => setPagination((current) => ({ ...current, offset: current.offset + current.limit }))}>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
