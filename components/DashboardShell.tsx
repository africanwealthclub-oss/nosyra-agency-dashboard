"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar, { type NavId } from "./Sidebar";
import TopHeader from "./TopHeader";

const PATH_TO_NAV: Record<string, NavId> = {
  "/": "overview",
  "/clients": "clients",
  "/outreach": "outreach",
  "/follow-ups": "followups",
  "/content": "content",
  "/finance": "finance",
  "/settings": "settings",
};

const PATH_TO_TITLE: Record<string, string> = {
  "/": "Overview",
  "/clients": "Clients",
  "/outreach": "Outreach",
  "/follow-ups": "Follow-ups",
  "/content": "Content",
  "/finance": "Finance",
  "/settings": "Settings",
};

const FOOTER =
  "Nosyra Digital · Figures as of Tuesday 8 December 2026 · Verify in Gmail Sent before sending anything.";

/**
 * Shared app shell (§15.1): fixed 248 px navy sidebar on desktop, 280 px
 * drawer behind a hamburger below 1024 px, sticky top header, content column.
 * The active nav item follows the current route.
 */
export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = PATH_TO_NAV[pathname] ?? "overview";
  const title = PATH_TO_TITLE[pathname] ?? "Overview";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  // Navigating closes the drawer.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  return (
    <div className="min-h-screen bg-bg">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] lg:block">
        <Sidebar active={active} />
      </aside>

      {/* Mobile drawer — no close button: Esc / scrim dismisses it (§15.10). */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setDrawerOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="absolute inset-0 h-full w-full bg-navy-deep/50"
          />
          <div className="absolute inset-y-0 left-0 w-[280px] bg-navy">
            <Sidebar active={active} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-[248px]">
        <TopHeader
          title={title}
          onMenuClick={() => setDrawerOpen(true)}
          menuButtonRef={menuButtonRef}
        />

        <main className="mx-auto flex w-full max-w-[1192px] flex-col gap-6 px-4 py-6 md:px-6">
          {children}
          <footer className="pt-2 text-center text-xs text-muted">{FOOTER}</footer>
        </main>
      </div>
    </div>
  );
}
