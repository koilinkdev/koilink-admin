import {
  BarChart3,
  Bell,
  FileText,
  LayoutDashboard,
  Link2,
  ShieldCheck,
  Users,
  WalletCards,
} from "lucide-react";

export const navSections = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", path: "/", icon: LayoutDashboard },
      { label: "Analytics", path: "/analytics", icon: BarChart3 },
      { label: "Revenue", path: "/revenue", icon: WalletCards },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Users", path: "/users", icon: Users },
      { label: "Matches", path: "/matches", icon: Link2 },
      { label: "Verifications", path: "/verifications", icon: ShieldCheck },
    ],
  },
  {
    title: "Admin Tools",
    items: [
      { label: "Content", path: "/content", icon: FileText },
      { label: "Notifications", path: "/notifications", icon: Bell },
      { label: "Plans", path: "/plans", icon: WalletCards },
    ],
  },
];
