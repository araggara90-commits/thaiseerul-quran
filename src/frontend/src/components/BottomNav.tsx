import { Link, useLocation } from "@tanstack/react-router";
import { CalendarDays, Home, Settings, Users, Wallet } from "lucide-react";

const NAV_ITEMS = [
  { path: "/home", label: "Home", icon: Home },
  { path: "/students", label: "Students", icon: Users },
  { path: "/attendance", label: "Attendance", icon: CalendarDays },
  { path: "/finance", label: "Finance", icon: Wallet },
  { path: "/settings", label: "Settings", icon: Settings },
] as const;

export function BottomNav() {
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-bottom"
      style={{ boxShadow: "0 -2px 16px oklch(0 0 0 / 0.08)" }}
      aria-label="Main navigation"
      data-ocid="bottom_nav"
    >
      <div className="flex items-stretch h-16 max-w-lg mx-auto">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-smooth relative group"
              data-ocid={`nav.${label.toLowerCase()}_link`}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
            >
              {/* Active indicator */}
              {isActive && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full"
                  style={{ background: "oklch(0.45 0.15 152.5)" }}
                />
              )}
              <span
                className={`transition-smooth ${
                  isActive
                    ? "text-primary scale-110"
                    : "text-muted-foreground group-hover:text-primary"
                }`}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  fill={isActive ? "oklch(0.45 0.15 152.5 / 0.15)" : "none"}
                />
              </span>
              <span
                className={`text-[10px] font-body leading-none transition-smooth ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-muted-foreground group-hover:text-primary"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
