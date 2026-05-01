import { BottomNav } from "@/components/BottomNav";
import { CrescentMoon } from "@/components/IslamicIcons";
import { useAuth } from "@/hooks/useAuth";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showNav?: boolean;
  title?: string;
}

export function Layout({
  children,
  showHeader = true,
  showNav = true,
  title,
}: LayoutProps) {
  const { isAuthenticated } = useAuth();
  const displayNav = showNav && isAuthenticated;

  return (
    <div className="min-h-screen bg-background flex flex-col islamic-pattern-bg">
      {showHeader && (
        <header
          className="sticky top-0 z-40 islamic-header-gradient text-white"
          data-ocid="app_header"
        >
          {/* Decorative top bar */}
          <div
            className="h-0.5 w-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.73 0.18 85.5 / 0.6), oklch(0.73 0.18 85.5), oklch(0.73 0.18 85.5 / 0.6))",
            }}
          />
          <div className="flex items-center gap-3 px-4 py-3">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src="/assets/images/app-logo.png"
                alt="Thaiseerul Quran Logo"
                className="w-10 h-10 rounded-full object-cover border-2"
                style={{ borderColor: "oklch(0.73 0.18 85.5 / 0.6)" }}
              />
            </div>
            {/* App name */}
            <div className="flex-1 min-w-0">
              <h1 className="font-display font-bold text-lg leading-tight text-white truncate">
                Thaiseerul Quran
              </h1>
              {title ? (
                <p className="text-xs text-white/70 truncate">{title}</p>
              ) : (
                <p className="text-xs text-white/70 truncate font-body">
                  تيسير القرآن
                </p>
              )}
            </div>
            {/* Decorative crescent */}
            <span style={{ color: "oklch(0.73 0.18 85.5)" }}>
              <CrescentMoon className="w-6 h-6 flex-shrink-0" />
            </span>
          </div>
        </header>
      )}

      <main
        className={`flex-1 flex flex-col ${displayNav ? "pb-20" : ""}`}
        data-ocid="main_content"
      >
        {children}
      </main>

      {displayNav && <BottomNav />}

      {/* Footer — only shown on pages without bottom nav */}
      {!displayNav && (
        <footer className="bg-muted/40 border-t border-border py-3 px-4 text-center">
          <p className="text-xs text-muted-foreground font-body">
            &copy; {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      )}
    </div>
  );
}
