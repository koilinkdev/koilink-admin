import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Search,
  Download,
  MoreVertical,
  Plus,
  Inbox,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { TableSkeleton } from "@components/Skeletons";
import { EmptyState } from "@components/EmptyState";
import { useToast } from "@components/ToastProvider";
import { CreateTicketForm } from "@components/CreateTicketForm";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";

export function TicketQueue() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("Status");
  const [priorityFilter, setPriorityFilter] = useState<string>("Priority");
  const [assignedToFilter, setAssignedToFilter] = useState<string>("Assigned");
  const [sortBy, setSortBy] = useState<string>("Newest");
  const [rowsPerPage, setRowsPerPage] = useState<string>("10");

  const prioritySortOrder: Record<string, number> = {
    Critical: 0,
    High: 1,
    Medium: 2,
    Low: 3,
  };

  const statusSortOrder: Record<string, number> = {
    Open: 0,
    "In Progress": 1,
    Closed: 2,
  };

  const tickets = [
    {
      id: "#T-1048",
      subject: "Cannot access billing settings",
      requester: "John Smith",
      priority: "Critical",
      status: "Open",
      assignedTo: "Unassigned",
      created: "2h ago",
    },
    {
      id: "#T-1047",
      subject: "Export CSV not working",
      requester: "Sarah Lee",
      priority: "High",
      status: "In Progress",
      assignedTo: "Sarah Kim",
      created: "1d ago",
    },
    {
      id: "#T-1045",
      subject: "Cannot upgrade subscription",
      requester: "Ardith Jast",
      priority: "Medium",
      status: "Open",
      assignedTo: "Michael B.",
      created: "2d ago",
    },
    {
      id: "#T-1044",
      subject: "Invoice PDF missing company info",
      requester: "Jeffrey Collins",
      priority: "Low",
      status: "Open",
      assignedTo: "Unassigned",
      created: "2d ago",
    },
    {
      id: "#T-1042",
      subject: "Duplicate charges on credit card",
      requester: "Ashton Auer",
      priority: "Critical",
      status: "In Progress",
      assignedTo: "Sarah Kim",
      created: "3d ago",
    },
    {
      id: "#T-1039",
      subject: "Question about Enterprise plan",
      requester: "Golda Gleason",
      priority: "Low",
      status: "Closed",
      assignedTo: "Sarah Kim",
      created: "5d ago",
    },
    {
      id: "#T-1035",
      subject: "2FA not sending SMS codes",
      requester: "Maurine R.",
      priority: "High",
      status: "Closed",
      assignedTo: "Michael B.",
      created: "6d ago",
    },
    {
      id: "#T-1031",
      subject: "Can't add team member",
      requester: "Buford Bradtke",
      priority: "Medium",
      status: "Open",
      assignedTo: "Unassigned",
      created: "7d ago",
    },
  ];

  const parseTicketAgeToMinutes = (created: string) => {
    const match = created.match(/^(\d+)([hd])\s+ago$/i);
    if (!match) return Number.MAX_SAFE_INTEGER;

    const amount = Number.parseInt(match[1], 10);
    const unit = match[2].toLowerCase();
    return unit === "h" ? amount * 60 : amount * 60 * 24;
  };

  const toggleTicket = (id: string) => {
    setSelectedTickets((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedTickets.length === tickets.length) {
      setSelectedTickets([]);
    } else {
      setSelectedTickets(tickets.map((t) => t.id));
    }
  };

  const getPriorityBadge = (priority: string) => {
    const styles = {
      Critical: "bg-rose-500/20 text-rose-400",
      High: "bg-amber-500/20 text-amber-400",
      Medium: "bg-blue-500/20 text-blue-400",
      Low: "bg-muted text-muted-foreground",
    };
    return styles[priority as keyof typeof styles] || styles.Low;
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      Open: "bg-blue-500/20 text-blue-400",
      "In Progress": "bg-amber-500/20 text-amber-400",
      Closed: "bg-muted text-muted-foreground",
    };
    return styles[status as keyof typeof styles] || styles.Open;
  };

  // Filter tickets
  const statusOptions = Array.from(new Set(tickets.map((ticket) => ticket.status))).sort(
    (a, b) => (statusSortOrder[a] ?? 999) - (statusSortOrder[b] ?? 999)
  );

  const priorityOptions = Array.from(new Set(tickets.map((ticket) => ticket.priority))).sort(
    (a, b) => (prioritySortOrder[a] ?? 999) - (prioritySortOrder[b] ?? 999)
  );

  const assignedOptions = Array.from(new Set(tickets.map((ticket) => ticket.assignedTo))).sort(
    (a, b) => {
      if (a === "Unassigned") return -1;
      if (b === "Unassigned") return 1;
      return a.localeCompare(b);
    }
  );

  const filteredTickets = tickets
    .filter((ticket) => {
      const matchesSearch =
        ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.requester.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "Status" || ticket.status === statusFilter;
      const matchesPriority = priorityFilter === "Priority" || ticket.priority === priorityFilter;
      const matchesAssigned = assignedToFilter === "Assigned" || ticket.assignedTo === assignedToFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesAssigned;
    })
    .sort((a, b) => {
      if (sortBy === "Oldest") {
        return parseTicketAgeToMinutes(b.created) - parseTicketAgeToMinutes(a.created);
      }

      if (sortBy === "Priority") {
        const priorityDiff =
          (prioritySortOrder[a.priority] ?? 999) - (prioritySortOrder[b.priority] ?? 999);
        if (priorityDiff !== 0) return priorityDiff;
        return parseTicketAgeToMinutes(a.created) - parseTicketAgeToMinutes(b.created);
      }

      if (sortBy === "Status") {
        const statusDiff =
          (statusSortOrder[a.status] ?? 999) - (statusSortOrder[b.status] ?? 999);
        if (statusDiff !== 0) return statusDiff;
        return parseTicketAgeToMinutes(a.created) - parseTicketAgeToMinutes(b.created);
      }

      // "Newest" default
      return parseTicketAgeToMinutes(a.created) - parseTicketAgeToMinutes(b.created);
    });

  const handleExportCSV = () => {
    if (filteredTickets.length === 0) {
      showToast("error", "Export failed", "No tickets to export. Try adjusting your filters.");
    } else {
      showToast("success", "Export successful", `${filteredTickets.length} tickets exported to CSV.`);
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h1 className="text-xl md:text-2xl font-bold text-foreground">Ticket Queue</h1>
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-primary text-primary-foreground rounded-md text-xs md:text-sm hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Ticket</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 md:px-4 py-2 border border-border text-foreground rounded-md text-xs md:text-sm hover:bg-accent transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {/* Total Open */}
        <div className="border border-border rounded-lg bg-card p-3 md:p-4">
          <div className="text-xs md:text-sm text-muted-foreground mb-1 md:mb-2">Total Open</div>
          <div className="text-2xl md:text-3xl font-bold font-mono text-foreground mb-1">
            24
          </div>
          <div className="text-xs text-amber-400">+3 since yesterday</div>
        </div>

        {/* In Progress */}
        <div className="border border-border rounded-lg bg-card p-3 md:p-4">
          <div className="text-xs md:text-sm text-muted-foreground mb-1 md:mb-2">In Progress</div>
          <div className="text-2xl md:text-3xl font-bold font-mono text-foreground mb-1">
            11
          </div>
          <div className="text-xs text-blue-400">46% of open</div>
        </div>

        {/* Avg Response */}
        <div className="border border-border rounded-lg bg-card p-3 md:p-4">
          <div className="text-xs md:text-sm text-muted-foreground mb-1 md:mb-2">Avg Response</div>
          <div className="text-2xl md:text-3xl font-bold font-mono text-foreground mb-1">
            2h 14m
          </div>
          <div className="text-xs text-emerald-400">↓12% this week</div>
        </div>

        {/* Closed Today */}
        <div className="border border-border rounded-lg bg-card p-3 md:p-4">
          <div className="text-xs md:text-sm text-muted-foreground mb-1 md:mb-2">Closed Today</div>
          <div className="text-2xl md:text-3xl font-bold font-mono text-foreground mb-1">
            8
          </div>
          <div className="text-xs text-emerald-400">+2 vs yesterday</div>
        </div>
      </div>

      {/* Table Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 md:gap-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-3 flex-1">
          {/* Search */}
          <div className="relative w-full sm:w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tickets..."
              className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-xs md:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[130px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Status">All Status</SelectItem>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Priority Filter */}
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-full sm:w-[130px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Priority">All Priority</SelectItem>
              {priorityOptions.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {priority}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Assigned To Filter */}
          <Select value={assignedToFilter} onValueChange={setAssignedToFilter}>
            <SelectTrigger className="w-full sm:w-[130px]">
              <SelectValue placeholder="Assigned" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Assigned">All Assigned</SelectItem>
              {assignedOptions.map((assignedTo) => (
                <SelectItem key={assignedTo} value={assignedTo}>
                  {assignedTo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Dropdown */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[130px]">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Newest">Newest</SelectItem>
            <SelectItem value="Oldest">Oldest</SelectItem>
            <SelectItem value="Priority">Priority</SelectItem>
            <SelectItem value="Status">Status</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bulk Action Bar */}
      {selectedTickets.length > 0 && (
        <div className="flex items-center gap-4 px-4 py-3 bg-accent border border-border rounded-lg animate-in slide-in-from-top-2">
          <button
            onClick={() => setSelectedTickets([])}
            className="flex items-center gap-2 text-sm text-foreground hover:text-muted-foreground"
          >
            <X className="w-4 h-4" />
            {selectedTickets.length} selected
          </button>
          <div className="flex items-center gap-2 flex-1">
            <button className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-md text-sm text-foreground hover:bg-background transition-colors">
              Assign to
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-md text-sm text-foreground hover:bg-background transition-colors">
              Change Status
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="px-3 py-1.5 border border-border rounded-md text-sm text-foreground hover:bg-background transition-colors">
              Close All
            </button>
            <button className="px-3 py-1.5 border border-rose-500/50 text-rose-400 rounded-md text-sm hover:bg-rose-500/10 transition-colors">
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="border border-border rounded-lg overflow-hidden">
        {isLoading ? (
          <TableSkeleton rows={8} />
        ) : filteredTickets.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No tickets found"
            description="No tickets match your current filters. Try adjusting your search or filters."
            actionLabel="Clear Filters"
            onAction={() => {
              setSearchQuery("");
              setStatusFilter("Status");
              setPriorityFilter("Priority");
              setAssignedToFilter("Assigned");
            }}
          />
        ) : (
          <>
          <div className="overflow-x-auto">
            <table className="table-unified w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-3 md:px-4 py-3 text-center w-12">
                    <input
                      type="checkbox"
                      checked={selectedTickets.length === tickets.length}
                      onChange={toggleAll}
                      className="w-4 h-4 rounded border-border bg-background cursor-pointer"
                    />
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    #ID
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Requester
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Assigned To
                  </th>
                  <th className="px-3 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-3 md:px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredTickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    onClick={() => navigate(`/tickets/${ticket.id.replace("#T-", "")}`)}
                    className="group hover:bg-accent/50 transition-colors cursor-pointer"
                  >
                    <td
                      className="px-3 md:px-4 py-3 text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={selectedTickets.includes(ticket.id)}
                        onChange={() => toggleTicket(ticket.id)}
                        className="w-4 h-4 rounded border-border bg-background cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          opacity: selectedTickets.includes(ticket.id) ? 1 : undefined,
                        }}
                      />
                    </td>
                    <td className="px-3 md:px-4 py-3 text-xs md:text-sm font-mono text-muted-foreground">
                      {ticket.id}
                    </td>
                    <td className="px-3 md:px-4 py-3 text-xs md:text-sm text-foreground max-w-md truncate">
                      {ticket.subject}
                    </td>
                    <td className="px-3 md:px-4 py-3 text-xs md:text-sm text-foreground">
                      {ticket.requester}
                    </td>
                    <td className="px-3 md:px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs ${getPriorityBadge(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-3 md:px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs ${getStatusBadge(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-3 md:px-4 py-3 text-xs md:text-sm text-foreground">
                      {ticket.assignedTo === "Unassigned" ? (
                        <span className="text-muted-foreground">—</span>
                      ) : (
                        ticket.assignedTo
                      )}
                    </td>
                    <td className="px-3 md:px-4 py-3 text-xs md:text-sm text-muted-foreground">
                      {ticket.created}
                    </td>
                    <td className="px-3 md:px-4 py-3 text-center">
                      <button 
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        {/* Table Footer / Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-3 md:p-4 border-t border-border gap-3">
          <div className="flex items-center gap-2">
            <Select value={rowsPerPage} onValueChange={setRowsPerPage}>
              <SelectTrigger className="w-[70px] h-8 text-xs md:text-sm" size="sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-xs md:text-sm text-muted-foreground">rows per page</span>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <span className="text-xs md:text-sm text-muted-foreground">Page 1 of 8</span>
            <div className="flex items-center gap-1">
              <button
                disabled
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md hover:bg-accent text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
                <ChevronLeft className="w-3 h-3 md:w-4 md:h-4 -ml-2 md:-ml-3" />
              </button>
              <button
                disabled
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md hover:bg-accent text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
              </button>
              <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md text-xs md:text-sm bg-primary text-primary-foreground font-medium">
                1
              </button>
              <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md text-xs md:text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                2
              </button>
              <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md text-xs md:text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                3
              </button>
              <span className="text-muted-foreground px-1 md:px-2 text-xs md:text-sm">...</span>
              <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md text-xs md:text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                8
              </button>
              <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              </button>
              <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4 -ml-2 md:-ml-3" />
              </button>
            </div>
          </div>
        </div>
          </>
        )}
      </div>

      {showCreateForm && (
        <CreateTicketForm onClose={() => setShowCreateForm(false)} />
      )}
    </div>
  );
}
