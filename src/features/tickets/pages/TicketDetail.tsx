import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Lock,
  Clock,
  User,
  Hash,
  AlertCircle,
  Send,
} from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";

interface Reply {
  id: string;
  author: string;
  authorType: "customer" | "admin";
  avatar: string;
  timestamp: string;
  content: string;
}

interface InternalNote {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  content: string;
}

interface ActionHistoryItem {
  id: string;
  timestamp: string;
  action: string;
}

const mockReplies: Reply[] = [
  {
    id: "1",
    author: "John Smith",
    authorType: "customer",
    avatar: "JS",
    timestamp: "Feb 14, 2:34 PM",
    content:
      "I'm unable to export my reports to PDF. When I click the export button, nothing happens. I've tried on Chrome and Safari with the same result.",
  },
  {
    id: "2",
    author: "Sarah Kim",
    authorType: "admin",
    avatar: "SK",
    timestamp: "Feb 14, 4:00 PM",
    content:
      "Hi John, thank you for reaching out. I've checked your account and I can see the issue. It looks like there was a temporary problem with our PDF generation service. Can you please try again now? I've also enabled detailed logging on your account so we can track this better.",
  },
  {
    id: "3",
    author: "John Smith",
    authorType: "customer",
    avatar: "JS",
    timestamp: "Feb 14, 4:15 PM",
    content:
      "Thanks Sarah! I just tried again and it's working now. The PDF downloaded successfully. Really appreciate the quick response!",
  },
];

const mockInternalNotes: InternalNote[] = [
  {
    id: "1",
    author: "satnaing",
    avatar: "SN",
    timestamp: "Feb 14, 3:00 PM",
    content:
      "User is on Pro plan migrated last week — check Stripe for billing record #sub_abc123",
  },
];

const mockActionHistory: ActionHistoryItem[] = [
  {
    id: "1",
    timestamp: "Feb 14, 2:34 PM",
    action: "Ticket created by John Smith",
  },
  {
    id: "2",
    timestamp: "Feb 14, 3:00 PM",
    action: "Assigned to Sarah Kim (by satnaing)",
  },
  {
    id: "3",
    timestamp: "Feb 14, 3:05 PM",
    action: "Status: Open → In Progress (by Sarah Kim)",
  },
  {
    id: "4",
    timestamp: "Feb 14, 4:00 PM",
    action: "Reply added by Sarah Kim",
  },
];

export function TicketDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [replyText, setReplyText] = useState("");
  const [noteText, setNoteText] = useState("");
  const [status, setStatus] = useState("In Progress");
  const [priority, setPriority] = useState("High");
  const [assignedTo, setAssignedTo] = useState("Sarah Kim");

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          onClick={() => navigate("/tickets")}
          className="p-2 rounded-md border border-border hover:bg-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold">Ticket #TKT-{id}</h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            PDF Export Issue - Cannot download reports
          </p>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 md:gap-6">
        {/* Left Column */}
        <div className="space-y-4 md:space-y-6">
          {/* Ticket Details Card */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <div className="flex items-start gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-base md:text-lg flex-shrink-0">
                JS
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-base md:text-lg">John Smith</h3>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wide bg-[#1E3A5F] text-[#60A5FA]">
                    Customer
                  </span>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground mt-1 truncate">
                  john.smith@company.com
                </p>
                <div className="flex items-center gap-3 md:gap-4 mt-2 md:mt-3 text-xs md:text-sm text-muted-foreground flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 md:w-4 md:h-4" />
                    <span>Feb 14, 2:34 PM</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Hash className="w-3 h-3 md:w-4 md:h-4" />
                    <span>TKT-{id}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-border">
              <h4 className="font-semibold mb-2 md:mb-3 text-sm md:text-base">Description</h4>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                I'm unable to export my reports to PDF. When I click the export
                button, nothing happens. I've tried on Chrome and Safari with
                the same result. This is blocking my weekly reporting process.
              </p>
            </div>
          </div>

          {/* Replies Section */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4">Replies</h3>

            <div className="space-y-4 md:space-y-6">
              {mockReplies.map((reply, index) => (
                <div key={reply.id}>
                  {index > 0 && <div className="border-t border-border mb-4 md:mb-6" />}
                  <div className="flex gap-2 md:gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs md:text-sm flex-shrink-0">
                      {reply.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-semibold text-xs md:text-sm">
                          {reply.author}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {reply.timestamp}
                        </span>
                        {reply.authorType === "admin" && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wide bg-primary/20 text-primary">
                            Admin
                          </span>
                        )}
                      </div>
                      <div
                        className={`p-3 md:p-4 rounded-lg text-xs md:text-sm leading-relaxed ${
                          reply.authorType === "admin"
                            ? "bg-primary/10 text-foreground"
                            : "bg-accent text-foreground"
                        }`}
                      >
                        {reply.content}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply Input */}
            <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-border">
              <div className="flex gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs md:text-sm flex-shrink-0">
                  SK
                </div>
                <div className="flex-1">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a reply..."
                    className="w-full min-h-[100px] px-3 md:px-4 py-2 md:py-3 bg-background border border-border rounded-lg text-xs md:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                  />
                  <div className="flex items-center justify-end gap-2 mt-3">
                    <button className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
                      Cancel
                    </button>
                    <button className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-xs md:text-sm font-medium">
                      <Send className="w-3 h-3 md:w-4 md:h-4" />
                      Send Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Internal Notes Section */}
          <div
            className="rounded-lg border border-border bg-card p-4 md:p-6"
            style={{ backgroundColor: "rgba(245, 158, 11, 0.05)" }}
          >
            <div className="flex items-center gap-2 mb-3 md:mb-4">
              <Lock className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-500" />
              <h3 className="font-semibold text-sm md:text-base">Internal Notes</h3>
              <span className="text-xs text-amber-600/70">(Admin Only)</span>
            </div>

            <div className="space-y-4">
              {mockInternalNotes.map((note) => (
                <div key={note.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center font-semibold text-xs flex-shrink-0">
                    {note.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">
                        {note.author}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {note.timestamp}
                      </span>
                    </div>
                    <div
                      className="p-3 rounded-lg text-sm leading-relaxed"
                      style={{
                        backgroundColor: "rgba(245, 158, 11, 0.1)",
                        color: "hsl(var(--foreground))",
                      }}
                    >
                      {note.content}
                    </div>
                  </div>
                </div>
              ))}

              {/* Note Input */}
              <div className="mt-4 pt-4 border-t border-amber-500/20">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center font-semibold text-xs flex-shrink-0">
                    SN
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Write an internal note..."
                      className="w-full min-h-[72px] px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 resize-y"
                    />
                    <div className="flex items-center justify-end mt-2">
                      <button className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors">
                        Save Note
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4 md:space-y-6">
          {/* Ticket Management */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <h3 className="font-semibold mb-4">Ticket Management</h3>

            <div className="space-y-4">
              {/* Status */}
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Priority
                </label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Assign To */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Assign To
                </label>
                <Select value={assignedTo} onValueChange={setAssignedTo}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sarah Kim">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-[10px]">
                          SK
                        </div>
                        <span>Sarah Kim</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="Michael Brown">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-[10px]">
                          MB
                        </div>
                        <span>Michael Brown</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="satnaing">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-[10px]">
                          SN
                        </div>
                        <span>satnaing</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Action History */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <h3 className="font-semibold mb-4">Action History</h3>

            <div className="space-y-4">
              {mockActionHistory.map((item, index) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    {index < mockActionHistory.length - 1 && (
                      <div className="w-px h-full bg-border mt-1" />
                    )}
                  </div>
                  <div className="flex-1 pb-2 -mt-0.5">
                    <p className="text-[13px] text-muted-foreground">
                      {item.timestamp}
                    </p>
                    <p className="text-sm text-foreground">
                      {item.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
