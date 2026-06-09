import { LayoutDashboard, LogOut, Menu, Moon, Search, Settings, Sun } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { useTheme } from "@components/ThemeProvider";
import { clearAuthSession, getAuthSession } from "@lib/admin-api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";

const tabs = [
  { name: "Overview", path: "/" },
  { name: "Analytics", path: "/analytics" },
  { name: "Users", path: "/users" },
  { name: "Verifications", path: "/verifications" },
  { name: "Notifications", path: "/notifications" },
];

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const session = getAuthSession();
  const adminLabel = session?.user.email || session?.user.phone || "Admin";
  const initials = adminLabel.slice(0, 2).toUpperCase();

  const isActiveTab = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    clearAuthSession();
    navigate("/signin", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-background px-3 md:gap-6 md:px-6">
      <button
        onClick={onMenuClick}
        className="-ml-2 p-2 text-muted-foreground hover:text-foreground lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-2 lg:hidden">
        <img src="/koilink-logo.png" alt="Koilink" className="h-7 w-28 object-contain object-left" />
        <span className="text-sm font-bold text-foreground">Admin</span>
      </div>

      <nav className="hidden items-center gap-1 md:flex">
        {tabs.map((tab) => (
          <Link
            key={tab.name}
            to={tab.path}
            className={`px-3 py-2 text-sm transition-colors lg:px-4 ${
              isActiveTab(tab.path)
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.name}
          </Link>
        ))}
      </nav>

      <div className="flex-1" />

      <div className="flex items-center gap-2 md:gap-3">
        <button className="hidden w-56 items-center rounded-md border border-border bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground sm:flex lg:w-72">
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            <span className="hidden md:inline">Search admin data</span>
          </span>
          <kbd className="ml-auto hidden items-center rounded bg-muted px-1.5 py-0.5 text-xs lg:inline-flex">
            Ctrl K
          </kbd>
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground sm:hidden">
          <Search className="h-4 w-4" />
        </button>

        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

        <Link
          to="/plans"
          className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground md:flex"
          aria-label="Open plans"
        >
          <Settings className="h-4 w-4" />
        </Link>

        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm text-foreground hover:bg-accent"
              aria-label="Open user menu"
            >
              {initials}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link to="/">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/plans">
                <Settings className="h-4 w-4" />
                Plans and settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
