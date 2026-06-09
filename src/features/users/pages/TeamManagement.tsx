import { useState } from "react";
import {
  UserPlus,
  Search,
  MoreVertical,
  Shield,
  Mail,
  Calendar,
  Crown,
  Settings,
  Edit,
  Trash2,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@components/ui/dialog";
import { toast } from "sonner";

type Role = "owner" | "admin" | "moderator";
type Status = "active" | "inactive" | "pending";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joinedDate: string;
  lastActive: string;
  avatar?: string;
}

export function TeamManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | "all">("all");
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState<Role>("moderator");

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@shadcnadmin.com",
      role: "owner",
      status: "active",
      joinedDate: "2024-01-15",
      lastActive: "2026-02-28T14:30:00Z",
    },
    {
      id: "2",
      name: "John Doe",
      email: "john.doe@shadcnadmin.com",
      role: "admin",
      status: "active",
      joinedDate: "2024-03-20",
      lastActive: "2026-02-28T13:45:00Z",
    },
    {
      id: "3",
      name: "Emily Chen",
      email: "emily.chen@shadcnadmin.com",
      role: "admin",
      status: "active",
      joinedDate: "2024-06-10",
      lastActive: "2026-02-28T12:20:00Z",
    },
    {
      id: "4",
      name: "Michael Brown",
      email: "michael.brown@shadcnadmin.com",
      role: "moderator",
      status: "active",
      joinedDate: "2024-09-05",
      lastActive: "2026-02-28T11:15:00Z",
    },
    {
      id: "5",
      name: "Lisa Anderson",
      email: "lisa.anderson@shadcnadmin.com",
      role: "moderator",
      status: "inactive",
      joinedDate: "2024-11-12",
      lastActive: "2026-02-25T09:30:00Z",
    },
    {
      id: "6",
      name: "David Wilson",
      email: "david.wilson@shadcnadmin.com",
      role: "moderator",
      status: "pending",
      joinedDate: "2026-02-28",
      lastActive: "-",
    },
  ]);

  const getRoleIcon = (role: Role) => {
    switch (role) {
      case "owner":
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case "admin":
        return <Shield className="w-4 h-4 text-blue-500" />;
      case "moderator":
        return <Settings className="w-4 h-4 text-purple-500" />;
    }
  };

  const getRoleColor = (role: Role) => {
    switch (role) {
      case "owner":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "admin":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "moderator":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
    }
  };

  const getStatusColor = (status: Status) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "inactive":
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
      case "pending":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
    }
  };

  const getRolePermissions = (role: Role) => {
    switch (role) {
      case "owner":
        return "Full system access, billing, team management";
      case "admin":
        return "User management, content moderation, reports";
      case "moderator":
        return "Content moderation, basic user support";
    }
  };

  const formatLastActive = (timestamp: string) => {
    if (timestamp === "-") return "Never";
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const filteredMembers = teamMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "all" || member.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  const handleAddMember = () => {
    if (!newMemberEmail) {
      toast.error("Please enter an email address");
      return;
    }

    const newMember: TeamMember = {
      id: String(teamMembers.length + 1),
      name: newMemberEmail.split("@")[0],
      email: newMemberEmail,
      role: newMemberRole,
      status: "pending",
      joinedDate: new Date().toISOString().split("T")[0],
      lastActive: "-",
    };

    setTeamMembers([...teamMembers, newMember]);
    setIsAddMemberOpen(false);
    setNewMemberEmail("");
    setNewMemberRole("moderator");
    toast.success("Team member invited successfully");
  };

  const handleRemoveMember = (id: string, name: string) => {
    setTeamMembers(teamMembers.filter((member) => member.id !== id));
    toast.success(`${name} removed from team`);
  };

  const handleChangeRole = (id: string, newRole: Role) => {
    setTeamMembers(
      teamMembers.map((member) =>
        member.id === id ? { ...member, role: newRole } : member
      )
    );
    toast.success("Role updated successfully");
  };

  const roleStats = {
    owner: teamMembers.filter((m) => m.role === "owner").length,
    admin: teamMembers.filter((m) => m.role === "admin").length,
    moderator: teamMembers.filter((m) => m.role === "moderator").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Team Management</h1>
          <p className="text-muted-foreground">
            Manage admin users, roles, and permissions
          </p>
        </div>
        <button
          onClick={() => setIsAddMemberOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
        >
          <UserPlus className="w-4 h-4" />
          Add Team Member
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Crown className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-foreground">
                {roleStats.owner}
              </p>
              <p className="text-sm text-muted-foreground">Owners</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-foreground">
                {roleStats.admin}
              </p>
              <p className="text-sm text-muted-foreground">Admins</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-foreground">
                {roleStats.moderator}
              </p>
              <p className="text-sm text-muted-foreground">Moderators</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Select
            value={selectedRole}
            onValueChange={(value) => setSelectedRole(value as Role | "all")}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="owner">Owner</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="moderator">Moderator</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Team Members Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-unified w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Member
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Role
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Joined Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Last Active
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">
                            {member.name}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Mail className="w-3 h-3" />
                            {member.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        {getRoleIcon(member.role)}
                        <Badge
                          variant="outline"
                          className={`${getRoleColor(member.role)} capitalize`}
                        >
                          {member.role}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {getRolePermissions(member.role)}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge
                        variant="outline"
                        className={`${getStatusColor(member.status)} capitalize`}
                      >
                        {member.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {new Date(member.joinedDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm text-muted-foreground">
                        {formatLastActive(member.lastActive)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-2 hover:bg-muted rounded-md transition-colors">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem
                            onClick={() => handleChangeRole(member.id, "admin")}
                            disabled={member.role === "owner"}
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Change Role
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleRemoveMember(member.id, member.name)}
                            disabled={member.role === "owner"}
                            className="text-red-500 focus:text-red-500"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove Member
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-12 h-12 text-muted-foreground/50" />
                      <p className="text-sm text-muted-foreground">
                        No team members found
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Dialog */}
      <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Team Member</DialogTitle>
            <DialogDescription>
              Invite a new member to your admin team. They'll receive an email with
              instructions to join.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Email Address
              </label>
              <input
                type="email"
                placeholder="member@shadcnadmin.com"
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Role</label>
              <Select
                value={newMemberRole}
                onValueChange={(value) => setNewMemberRole(value as Role)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="owner">Owner</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {getRolePermissions(newMemberRole)}
              </p>
            </div>
          </div>
          <DialogFooter>
            <button
              onClick={() => setIsAddMemberOpen(false)}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleAddMember}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              Send Invitation
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
