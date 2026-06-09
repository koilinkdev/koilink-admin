import { useEffect, useState } from "react";
import { FileText, RefreshCw, Search } from "lucide-react";
import { EmptyState } from "@components/EmptyState";
import { TableSkeleton } from "@components/Skeletons";
import { Button } from "@components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { useToast } from "@components/ToastProvider";
import { ApiError, ContentItem, adminApi, formatDate } from "@lib/admin-api";

export function ContentManagement() {
  const { showToast } = useToast();
  const [items, setItems] = useState<ContentItem[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [pagination, setPagination] = useState({ total: 0, limit: 25, offset: 0, hasMore: false });
  const [search, setSearch] = useState("");
  const [published, setPublished] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [list, nextStats] = await Promise.all([
        adminApi.content({
          limit: pagination.limit,
          offset: pagination.offset,
          search,
          published: published === "all" ? undefined : published,
        }),
        adminApi.contentStats(),
      ]);
      setItems(list.items);
      setPagination(list.pagination);
      setStats(nextStats);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = window.setTimeout(() => void load(), 250);
    return () => window.clearTimeout(id);
  }, [pagination.limit, pagination.offset, search, published]);

  const togglePublish = async (item: ContentItem) => {
    try {
      await adminApi.toggleContent(item._id, !item.published);
      showToast("success", "Content updated", item.published ? "Content unpublished." : "Content published.");
      await load();
    } catch (err) {
      showToast("error", "Action failed", err instanceof ApiError ? err.message : "Could not update content");
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Content</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage segmented user-facing content records.</p>
        </div>
        <Button variant="outline" onClick={load}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {[
          ["Total", stats?.overview?.total ?? 0],
          ["Published", stats?.overview?.published ?? 0],
          ["Unpublished", stats?.overview?.unpublished ?? 0],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card p-4">
            <div className="text-sm text-muted-foreground">{label}</div>
            <div className="mt-1 font-mono text-2xl font-bold">{Number(value).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => { setSearch(event.target.value); setPagination((current) => ({ ...current, offset: 0 })); }}
            placeholder="Search title or slug"
            className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <Select value={published} onValueChange={(value) => { setPublished(value); setPagination((current) => ({ ...current, offset: 0 })); }}>
          <SelectTrigger className="w-full md:w-[180px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All content</SelectItem>
            <SelectItem value="true">Published</SelectItem>
            <SelectItem value="false">Unpublished</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {error ? <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</div> : null}

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {loading ? (
          <TableSkeleton rows={8} />
        ) : items.length === 0 ? (
          <EmptyState icon={FileText} title="No content found" description="No content records match the current filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[840px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Title</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Slug</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Segments</th>
                  <th className="px-4 py-3 text-left text-xs uppercase text-muted-foreground">Updated</th>
                  <th className="px-4 py-3 text-right text-xs uppercase text-muted-foreground">Publish</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id} className="border-b border-border/50">
                    <td className="px-4 py-3 text-sm font-medium">{item.title}</td>
                    <td className="px-4 py-3 font-mono text-sm text-muted-foreground">{item.slug}</td>
                    <td className="px-4 py-3 text-sm">{item.segments?.join(", ")}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(item.updatedAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant={item.published ? "outline" : "default"} onClick={() => togglePublish(item)}>
                        {item.published ? "Unpublish" : "Publish"}
                      </Button>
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
