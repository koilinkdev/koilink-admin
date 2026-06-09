import { ChevronDown, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { clearAuthSession, getAuthSession } from "@lib/admin-api";
import { navSections } from "./nav-items";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getAuthSession();
  const adminLabel = session?.user.email || session?.user.phone || "Admin";

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    clearAuthSession();
    navigate("/signin", { replace: true });
  };

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-[240px] flex-col border-r border-border bg-background lg:flex">
      <div className="flex h-16 items-center justify-center px-4">
        <div className="flex items-center gap-3">
          <img src="/koilink-logo.png" alt="Koilink" className="h-8 w-32 object-contain object-left" />
          <div>
            <div className="font-bold text-foreground">ADMIN</div>
            <div className="text-xs text-muted-foreground">Operations</div>
          </div>
        </div>
      </div>

      <nav className="minimal-scrollbar flex-1 overflow-y-auto px-3 py-4">
        {navSections.map((section) => (
          <div key={section.title} className="mb-4">
            <div className="mb-2 px-3 text-xs uppercase tracking-wider text-muted-foreground">
              {section.title}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative flex items-center gap-3 rounded-md px-3 py-2 transition-colors ${
                      active
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    }`}
                  >
                    {active ? <div className="absolute bottom-0 left-0 top-0 w-0.5 rounded-r bg-primary" /> : null}
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-accent/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <span className="text-xs text-muted-foreground">{adminLabel.slice(0, 2).toUpperCase()}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm text-foreground">Administrator</div>
                <div className="truncate text-xs text-muted-foreground">{adminLabel}</div>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-56">
            <DropdownMenuItem asChild>
              <Link to="/plans">Plans and settings</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}
