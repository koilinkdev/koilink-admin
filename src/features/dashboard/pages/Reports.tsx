import { useState } from "react";
import { Download, Clock, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Switch } from "@components/Switch";
import { Radio } from "@components/Radio";
import { Button } from "@components/ui/button";

type ReportType = "Revenue Summary" | "User Activity" | "Subscription Report";

const reportOptions: ReportType[] = ["Revenue Summary", "User Activity", "Subscription Report"];

// Sample data for different report types
const revenueSummaryData = [
  { date: "2026-02-10", revenue: "$4,523", newSubs: 45, churned: 12, netMrr: "$3,890" },
  { date: "2026-02-09", revenue: "$4,321", newSubs: 38, churned: 15, netMrr: "$3,650" },
  { date: "2026-02-08", revenue: "$4,156", newSubs: 42, churned: 18, netMrr: "$3,420" },
  { date: "2026-02-07", revenue: "$4,789", newSubs: 51, churned: 10, netMrr: "$4,210" },
  { date: "2026-02-06", revenue: "$4,234", newSubs: 35, churned: 14, netMrr: "$3,580" },
  { date: "2026-02-05", revenue: "$3,987", newSubs: 40, churned: 16, netMrr: "$3,340" },
  { date: "2026-02-04", revenue: "$4,445", newSubs: 48, churned: 11, netMrr: "$3,920" },
  { date: "2026-02-03", revenue: "$4,678", newSubs: 52, churned: 9, netMrr: "$4,150" },
];

const userActivityData = [
  { date: "2026-02-10", activeUsers: 2340, newUsers: 156, sessions: 8920, avgDuration: "12m 34s" },
  { date: "2026-02-09", activeUsers: 2298, newUsers: 142, sessions: 8654, avgDuration: "11m 52s" },
  { date: "2026-02-08", activeUsers: 2267, newUsers: 138, sessions: 8432, avgDuration: "12m 18s" },
  { date: "2026-02-07", activeUsers: 2412, newUsers: 168, sessions: 9234, avgDuration: "13m 05s" },
  { date: "2026-02-06", activeUsers: 2189, newUsers: 129, sessions: 8123, avgDuration: "11m 41s" },
  { date: "2026-02-05", activeUsers: 2245, newUsers: 145, sessions: 8387, avgDuration: "12m 09s" },
  { date: "2026-02-04", activeUsers: 2356, newUsers: 159, sessions: 8756, avgDuration: "12m 27s" },
  { date: "2026-02-03", activeUsers: 2401, newUsers: 172, sessions: 9012, avgDuration: "13m 14s" },
];

const subscriptionData = [
  { date: "2026-02-10", tier: "Pro", action: "New", amount: "$49", customer: "john@example.com" },
  { date: "2026-02-10", tier: "Enterprise", action: "Upgrade", amount: "$199", customer: "sarah@company.io" },
  { date: "2026-02-09", tier: "Starter", action: "New", amount: "$19", customer: "mike@startup.com" },
  { date: "2026-02-09", tier: "Pro", action: "Cancelled", amount: "-$49", customer: "alex@test.com" },
  { date: "2026-02-08", tier: "Pro", action: "New", amount: "$49", customer: "emma@design.co" },
  { date: "2026-02-08", tier: "Starter", action: "New", amount: "$19", customer: "david@agency.com" },
  { date: "2026-02-07", tier: "Enterprise", action: "New", amount: "$199", customer: "lisa@corp.com" },
  { date: "2026-02-07", tier: "Pro", action: "Upgrade", amount: "$49", customer: "tom@studio.io" },
];

export function Reports() {
  const [reportType, setReportType] = useState<ReportType>("Revenue Summary");
  const [format, setFormat] = useState<"CSV" | "PDF">("CSV");
  const [startDate, setStartDate] = useState("2026-01-18");
  const [endDate, setEndDate] = useState("2026-02-17");
  const [isExporting, setIsExporting] = useState(false);
  const [notifyMe, setNotifyMe] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleExport = () => {
    setIsExporting(true);
    // Simulate export delay
    setTimeout(() => {
      setIsExporting(false);
      alert(`Exporting ${reportType} as ${format} from ${startDate} to ${endDate}`);
    }, 1500);
  };

  const getCurrentData = () => {
    switch (reportType) {
      case "User Activity":
        return userActivityData;
      case "Subscription Report":
        return subscriptionData;
      default:
        return revenueSummaryData;
    }
  };

  const getTableColumns = () => {
    switch (reportType) {
      case "User Activity":
        return ["Date", "Active Users", "New Users", "Sessions", "Avg Duration"];
      case "Subscription Report":
        return ["Date", "Tier", "Action", "Amount", "Customer"];
      default:
        return ["Date", "Revenue", "New Subscribers", "Churned", "Net MRR"];
    }
  };

  const renderTableRow = (row: any, index: number) => {
    switch (reportType) {
      case "User Activity":
        return (
          <tr key={index} className="border-b border-border/50">
            <td className="py-3 px-4 text-sm text-foreground">{row.date}</td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.activeUsers.toLocaleString()}
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.newUsers.toLocaleString()}
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.sessions.toLocaleString()}
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.avgDuration}
            </td>
          </tr>
        );
      case "Subscription Report":
        return (
          <tr key={index} className="border-b border-border/50">
            <td className="py-3 px-4 text-sm text-foreground">{row.date}</td>
            <td className="py-3 px-4 text-sm text-foreground">{row.tier}</td>
            <td className="py-3 px-4 text-sm text-foreground">
              <span
                className={`inline-block px-2 py-0.5 rounded text-xs ${
                  row.action === "New"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : row.action === "Upgrade"
                    ? "bg-blue-500/20 text-blue-400"
                    : "bg-rose-500/20 text-rose-400"
                }`}
              >
                {row.action}
              </span>
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.amount}
            </td>
            <td className="py-3 px-4 text-sm text-muted-foreground">{row.customer}</td>
          </tr>
        );
      default:
        return (
          <tr key={index} className="border-b border-border/50">
            <td className="py-3 px-4 text-sm text-foreground">{row.date}</td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.revenue}
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.newSubs}
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.churned}
            </td>
            <td className="px-4 py-3 text-right text-sm text-foreground">
              {row.netMrr}
            </td>
          </tr>
        );
    }
  };

  const currentData = getCurrentData();
  const columns = getTableColumns();

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header Row */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
      </div>

      {/* Export Controls Card */}
      <div className="rounded-lg border border-border bg-card p-4 md:p-6">
        <h3 className="text-base md:text-lg font-bold mb-4 md:mb-6">Generate Report</h3>

        <div className="space-y-4 md:space-y-6">
          {/* Report Type */}
          <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 md:gap-4 items-start sm:items-center">
            <label className="text-sm text-muted-foreground">Report Type</label>
            <div className="relative">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value as ReportType)}
                className="w-full px-3 md:px-4 py-2 bg-background border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
              >
                {reportOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                ▾
              </div>
            </div>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 md:gap-4 items-start sm:items-center">
            <label className="text-sm text-muted-foreground">Date Range</label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-3">
              <div className="relative flex-1">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-10 pr-3 md:pr-4 py-2 bg-background border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <span className="text-muted-foreground hidden sm:inline">—</span>
              <div className="relative flex-1">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full pl-10 pr-3 md:pr-4 py-2 bg-background border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Format */}
          <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 md:gap-4 items-start sm:items-center">
            <label className="text-sm text-muted-foreground">Format</label>
            <div className="flex items-center gap-4 md:gap-6">
              <Radio
                name="format"
                value="CSV"
                checked={format === "CSV"}
                onChange={(value) => setFormat(value as "CSV" | "PDF")}
                label="CSV"
              />
              <Radio
                name="format"
                value="PDF"
                checked={format === "PDF"}
                onChange={(value) => setFormat(value as "CSV" | "PDF")}
                label="PDF"
              />
            </div>
          </div>

          {/* Export Button */}
          <div className="flex justify-end pt-4 border-t border-border">
            <Button
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span className="hidden sm:inline">Exporting...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export Report</span>
                  <span className="sm:hidden">Export</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-3 mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-bold">Preview</h3>
            <span className="text-xs md:text-sm text-muted-foreground">Showing last 30 days</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="table-unified w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border">
                {columns.map((column, index) => (
                  <th
                    key={column}
                    className={`py-3 px-3 md:px-4 text-xs md:text-sm font-medium text-muted-foreground ${
                      index === 0 ? "text-left" : "text-right"
                    }`}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{currentData.map((row, index) => renderTableRow(row, index))}</tbody>
          </table>
        </div>

        {/* Table Footer / Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 md:p-6 border-t border-border gap-3">
          <div className="flex items-center gap-2">
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="px-2 md:px-3 py-1.5 bg-background border border-border rounded-md text-foreground text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-xs md:text-sm text-muted-foreground">per page</span>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <span className="text-xs md:text-sm text-muted-foreground">Page 1 of 3</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md hover:bg-accent text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
              </button>
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md text-xs md:text-sm transition-colors ${
                    currentPage === page
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
                disabled={currentPage === 3}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-md hover:bg-accent text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Phase 2 Placeholder Card */}
      <div className="rounded-lg border-2 border-dashed border-border/60 bg-card/30 p-4 md:p-6 max-w-3xl">
        <div className="flex items-start gap-3 opacity-60">
          <div className="w-10 h-10 rounded-lg bg-muted/40 flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <h4 className="text-xs md:text-sm font-medium text-muted-foreground mb-1">
              Scheduled email reports — coming in Phase 2
            </h4>
            <p className="text-xs text-muted-foreground/80 mb-3">
              Get automated reports delivered to your inbox on a custom schedule.
            </p>
            <label className="flex items-center gap-2.5 cursor-pointer w-fit">
              <Switch
                checked={notifyMe}
                onChange={setNotifyMe}
              />
              <span className="text-xs text-muted-foreground">Notify me when available</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
