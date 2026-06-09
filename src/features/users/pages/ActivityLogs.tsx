import { useState } from "react";
import {
  Calendar,
  Search,
  Download,
  Filter,
  UserCheck,
  UserX,
  Settings,
  Shield,
  DollarSign,
  Users,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
} from "lucide-react";
import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";

type ActivityType = "auth" | "user" | "system" | "revenue" | "security";
type ActivitySeverity = "info" | "warning" | "success" | "error";

interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  type: ActivityType;
  severity: ActivitySeverity;
  details: string;
  ipAddress: string;
}

export function ActivityLogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<ActivityType | "all">("all");
  const [selectedSeverity, setSelectedSeverity] = useState<ActivitySeverity | "all">("all");
  const [dateRange, setDateRange] = useState("7d");

  const activityLogs: ActivityLog[] = [
    {
      id: "1",
      timestamp: "2026-02-28T14:32:00Z",
      user: "admin@shadcnadmin.com",
      action: "User account suspended",
      type: "user",
      severity: "warning",
      details: "Suspended user ID: user_789 for policy violation",
      ipAddress: "192.168.1.100",
    },
    {
      id: "2",
      timestamp: "2026-02-28T14:15:00Z",
      user: "john.doe@shadcnadmin.com",
      action: "Revenue report exported",
      type: "revenue",
      severity: "info",
      details: "Exported Q1 2026 revenue data (CSV format)",
      ipAddress: "192.168.1.101",
    },
    {
      id: "3",
      timestamp: "2026-02-28T13:45:00Z",
      user: "admin@shadcnadmin.com",
      action: "System settings updated",
      type: "system",
      severity: "success",
      details: "Updated maintenance window schedule",
      ipAddress: "192.168.1.100",
    },
    {
      id: "4",
      timestamp: "2026-02-28T13:20:00Z",
      user: "security@shadcnadmin.com",
      action: "Failed login attempt detected",
      type: "security",
      severity: "error",
      details: "Multiple failed login attempts from IP: 203.0.113.42",
      ipAddress: "203.0.113.42",
    },
    {
      id: "5",
      timestamp: "2026-02-28T12:50:00Z",
      user: "admin@shadcnadmin.com",
      action: "Admin user added",
      type: "auth",
      severity: "success",
      details: "Added new admin: sarah.johnson@shadcnadmin.com",
      ipAddress: "192.168.1.100",
    },
    {
      id: "6",
      timestamp: "2026-02-28T12:30:00Z",
      user: "john.doe@shadcnadmin.com",
      action: "User profile updated",
      type: "user",
      severity: "info",
      details: "Updated subscription plan for user_456",
      ipAddress: "192.168.1.101",
    },
    {
      id: "7",
      timestamp: "2026-02-28T11:45:00Z",
      user: "admin@shadcnadmin.com",
      action: "Payment refund processed",
      type: "revenue",
      severity: "warning",
      details: "Refunded $299.00 to customer_123",
      ipAddress: "192.168.1.100",
    },
    {
      id: "8",
      timestamp: "2026-02-28T11:20:00Z",
      user: "security@shadcnadmin.com",
      action: "Security policy updated",
      type: "security",
      severity: "success",
      details: "Enabled 2FA requirement for all admin accounts",
      ipAddress: "192.168.1.105",
    },
  ];

  const getTypeIcon = (type: ActivityType) => {
    switch (type) {
      case "auth":
        return <UserCheck className="w-4 h-4" />;
      case "user":
        return <Users className="w-4 h-4" />;
      case "system":
        return <Settings className="w-4 h-4" />;
      case "revenue":
        return <DollarSign className="w-4 h-4" />;
      case "security":
        return <Shield className="w-4 h-4" />;
    }
  };

  const getSeverityIcon = (severity: ActivitySeverity) => {
    switch (severity) {
      case "info":
        return <Info className="w-4 h-4 text-blue-500" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getSeverityColor = (severity: ActivitySeverity) => {
    switch (severity) {
      case "info":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "warning":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "success":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "error":
        return "bg-red-500/10 text-red-500 border-red-500/20";
    }
  };

  const getTypeColor = (type: ActivityType) => {
    switch (type) {
      case "auth":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "user":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "system":
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
      case "revenue":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "security":
        return "bg-red-500/10 text-red-500 border-red-500/20";
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      time: date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  };

  const filteredLogs = activityLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || log.type === selectedType;
    const matchesSeverity =
      selectedSeverity === "all" || log.severity === selectedSeverity;

    return matchesSearch && matchesType && matchesSeverity;
  });

  const handleExport = () => {
    // Simulate export functionality
    console.log("Exporting logs...");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Activity Logs</h1>
        <p className="text-muted-foreground">
          Monitor all admin actions, user activities, and system events
        </p>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-4">
        {/* Search and Export */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search logs by action, user, or details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Export Logs
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3">
          {/* Date Range */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 hours</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select
              value={selectedType}
              onValueChange={(value) => setSelectedType(value as ActivityType | "all")}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="auth">Authentication</SelectItem>
                <SelectItem value="user">User Management</SelectItem>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="revenue">Revenue</SelectItem>
                <SelectItem value="security">Security</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Severity Filter */}
          <Select
            value={selectedSeverity}
            onValueChange={(value) =>
              setSelectedSeverity(value as ActivitySeverity | "all")
            }
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Severities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="info">Info</SelectItem>
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="error">Error</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Activity Log Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-unified w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  User
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Action
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  IP Address
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => {
                  const { date, time } = formatTimestamp(log.timestamp);
                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-muted/30 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm text-foreground font-mono">
                            {time}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {date}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-foreground">{log.user}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2 text-sm text-foreground mb-1">
                            {getTypeIcon(log.type)}
                            {log.action}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {log.details}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className={`${getTypeColor(log.type)} capitalize`}
                        >
                          {log.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          {getSeverityIcon(log.severity)}
                          <Badge
                            variant="outline"
                            className={`${getSeverityColor(log.severity)} capitalize`}
                          >
                            {log.severity}
                          </Badge>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm font-mono text-muted-foreground">
                          {log.ipAddress}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Filter className="w-12 h-12 text-muted-foreground/50" />
                      <p className="text-sm text-muted-foreground">
                        No activity logs found matching your filters
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Footer */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Showing <span className="font-mono text-foreground">{filteredLogs.length}</span> of{" "}
            <span className="font-mono text-foreground">{activityLogs.length}</span> activities
          </span>
          <span className="text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}
