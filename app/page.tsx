"use client";

import { useEffect, useRef, useState } from "react";
import ActionCard from "@/components/ActionCard";
import Badge from "@/components/Badge";
import { EmailsChart, HillsPhasesChart } from "@/components/Charts";
import FollowUpTable from "@/components/FollowUpTable";
import MoneyCard from "@/components/MoneyCard";
import MusePanel from "@/components/MusePanel";
import PipelineBoard from "@/components/PipelineBoard";
import ProspectRow from "@/components/ProspectRow";
import SectionCard from "@/components/SectionCard";
import SectionHeader from "@/components/SectionHeader";
import SettingsCard from "@/components/SettingsCard";
import Sidebar, { type NavId } from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import { GitHubPanel, VercelPanel } from "@/components/ToolsPanels";
import TopHeader from "@/components/TopHeader";
import { IconClose } from "@/components/icons";

const TODAY_CARDS = [
  {
    badge: "Ready" as const,
    title: "Send the Hills quotation",
    body: "PDF only. The quotation is ready — build price GH¢72,000, first payment GH¢25,347. Not confirmed sent.",
    meta: "Next: send the PDF, then confirm it was sent.",
  },
  {
    badge: "Live today" as const,
    title: "Zeke charity-shop reel — 14:30",
    body: "Day 8 charity-shop reel goes out at 14:30 Lagos. The egusi reel posted at 08:30 today.",
    meta: "Facebook Page · Zeke Adaro",
  },
  {
    badge: "Action needed" as const,
    title: "Re-link nosyradigital01@gmail.com",
    body: "Sign-in expired. About 164 sends from this account are unverified until it is re-linked.",
    meta: "Gmail account 01 of 7",
  },
];

const KPIS = [
  { label: "Firms proven sent", value: "1,864", sub: "2–8 Dec 2026" },
  { label: "Bounced", value: "52", sub: "Do not re-send" },
  {
    label: "Sendable (upper bound)",
    value: "292",
    sub: "Real total ~200 · ~164 from 01 unverified",
  },
  { label: "Sending capacity", value: "7 × 100 / day", sub: "7 Gmail accounts" },
];

const CHANNEL_CARDS = [
  {
    badge: "Live today" as const,
    title: "Zeke Adaro — Facebook Page",
    body: "3 followers · 0 following (verified 8 Dec, 09:51). Day 8 egusi reel posted today 08:30. Charity-shop reel at 14:30 today. 90-day calendar: Day 1 = 1 Dec 2026.",
    meta: "Zeke Adaro · Lagos roots, London life",
  },
  {
    badge: "Blocked" as const,
    title: "Lines of Faith — Instagram",
    body: "@linesoffaithdaily locked behind mobile verification. David & Goliath video ready (88.6s) but not posted. Week 1 Days 2–7 videos built.",
    meta: "Instagram · @linesoffaithdaily",
  },
  {
    badge: "Behind" as const,
    title: "X — @nosyradigital",
    body: "Day 2: 11 posts still unscheduled. Days 3–7 unscheduled.",
    meta: "X · @nosyradigital",
  },
  {
    badge: "In progress" as const,
    title: "Weeknight Table — Pinterest",
    body: "28 recipes live. 7 of 30 pins published. 23 pins remaining (5, 7–14, 17–30).",
    meta: "Pinterest · The Weeknight Table",
  },
];

const PROSPECTS = [
  {
    name: "Livemas",
    note: "Preview live · client message drafted, not confirmed sent",
    status: "Preview live",
  },
  {
    name: "NESTGHANA",
    note: "Preview v2 not finished",
    status: "In progress",
  },
  {
    name: "SI Realtors GH",
    note: "Public demo live · admin link unconfirmed",
    status: "Demo live",
  },
  {
    name: "Awa Logistics",
    note: "Waiting on their budget answer — do not discount",
    status: "Waiting",
  },
];

const PHASES = [
  { name: "Phase 1", amount: "GH¢14,000" },
  { name: "Phase 2", amount: "GH¢26,000" },
  { name: "Phase 3", amount: "GH¢32,000" },
];

const OBSERVED_SECTIONS = [
  "today",
  "outreach",
  "charts",
  "clients",
  "pipeline",
  "followups",
  "content",
  "tools",
  "activity",
  "prospects",
  "settings",
];

const SECTION_TO_NAV: Record<string, NavId> = {
  today: "overview",
  outreach: "outreach",
  clients: "clients",
  followups: "followups",
  content: "content",
  activity: "finance",
  prospects: "clients",
  settings: "settings",
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<NavId>("overview");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const nav = SECTION_TO_NAV[entry.target.id];
            if (nav) setActive(nav);
          }
        }
      },
      { rootMargin: "-88px 0px -70% 0px" },
    );
    for (const id of OBSERVED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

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

  const needle = query.trim().toLowerCase();
  const prospects = needle
    ? PROSPECTS.filter((row) =>
        [row.name, row.note, row.status]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      )
    : PROSPECTS;

  const handleNavigate = (id: NavId) => {
    setActive(id);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden lg:block">
        <Sidebar active={active} onNavigate={handleNavigate} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setDrawerOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="absolute inset-0 h-full w-full bg-navy-deep/60"
          />
          <div className="absolute inset-y-0 left-0 flex w-[248px] flex-col bg-navy">
            <div className="flex justify-end px-3 pt-3">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-white"
              >
                <IconClose size={20} />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <Sidebar active={active} onNavigate={handleNavigate} />
            </div>
          </div>
        </div>
      )}

      <div className="lg:pl-[248px]">
        <TopHeader
          query={query}
          onQueryChange={setQuery}
          onMenuClick={() => setDrawerOpen(true)}
          menuButtonRef={menuButtonRef}
        />

        <main className="mx-auto flex w-full max-w-[1192px] flex-col gap-6 px-4 py-6 md:px-6">
          {/* 1. Today */}
          <section id="today" aria-labelledby="today-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="today-title" eyebrow="Today · Tuesday 8 December 2026" title="Today" />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {TODAY_CARDS.map((card) => (
                <ActionCard key={card.title} {...card} />
              ))}
            </div>
          </section>

          {/* 2. Outreach pipeline — KPI row */}
          <section id="outreach" aria-labelledby="outreach-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="outreach-title" eyebrow="Pipeline · Email outreach" title="Outreach pipeline" />
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {KPIS.map((kpi) => (
                <StatCard key={kpi.label} {...kpi} />
              ))}
            </div>
          </section>

          {/* 3. Charts */}
          <section id="charts" aria-labelledby="charts-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="charts-title" eyebrow="Performance · 1–7 Dec 2026" title="Charts" />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <EmailsChart />
              <HillsPhasesChart />
            </div>
          </section>

          {/* 4. Hills deal */}
          <section id="clients" aria-labelledby="hills-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="hills-title" eyebrow="Big deal · Hills Digital Institute, Ghana" title="Hills deal" />
            <SectionCard>
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-bold text-navy">
                    Hills Digital Institute — e-learning platform
                  </h3>
                  <Badge status="Ready" />
                </div>
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div className="flex flex-1 flex-col">
                    <p className="text-[13px] font-semibold text-muted">Build price</p>
                    <p className="mt-1 font-display text-4xl font-bold tabular-nums text-navy">
                      GH¢72,000
                    </p>
                    <p className="mt-1 text-[13px] text-muted">
                      Regular GH¢80,000 less 10% (GH¢8,000)
                    </p>
                    <p className="mt-5 text-[13px] font-semibold text-muted">
                      First payment on approval
                    </p>
                    <p className="mt-1 font-display text-xl font-bold tabular-nums text-navy">
                      GH¢25,347 (US$2,130)
                    </p>
                    <p className="mt-3 text-sm text-ink">GH¢7,000 — Phase 1 first half</p>
                    <p className="mt-1 text-sm text-ink">GH¢18,214 — first-year hosting</p>
                    <p className="mt-1 text-sm text-ink">GH¢133 — domain (.com)</p>
                    <p className="mt-3 text-sm font-semibold text-navy">
                      First-year total: GH¢90,347
                    </p>
                  </div>
                  <div aria-hidden="true" className="hidden w-px shrink-0 bg-border lg:block" />
                  <div aria-hidden="true" className="h-px bg-border lg:hidden" />
                  <div className="flex flex-col lg:w-[340px] lg:shrink-0">
                    <p className="text-[13px] font-semibold text-muted">
                      Phases — 50% to start, 50% on delivery
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {PHASES.map((phase) => (
                        <div key={phase.name} className="flex items-baseline justify-between gap-4">
                          <p className="text-sm font-semibold text-ink">{phase.name}</p>
                          <p className="text-sm font-bold tabular-nums text-navy">{phase.amount}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-[13px] leading-[150%] text-muted">
                      Timeline: 8–12 weeks from approval. Demo end of Week 5, launch end of Week 8.
                    </p>
                    <p className="mt-3 text-[13px] font-semibold text-warning">
                      Status: quotation ready — not confirmed sent.
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>
          </section>

          {/* 5. Pipeline board */}
          <section id="pipeline" aria-labelledby="pipeline-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="pipeline-title" eyebrow="Pipeline · Deals in motion" title="Pipeline board" />
            <PipelineBoard />
          </section>

          {/* 6. Follow-up table */}
          <section id="followups" aria-labelledby="followups-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <FollowUpTable query={query} />
            <p className="rounded-xl bg-amber-soft px-5 py-3.5 text-sm leading-[150%] text-ink">
              Rule: approvals in batches of 8 only — never one-by-one cards. Follow-up batches are
              prepared for approval in the main chat; they never send on their own.
            </p>
          </section>

          {/* 7. Content channels */}
          <section id="content" aria-labelledby="channels-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="channels-title" eyebrow="Content · Four channels" title="Content channels" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CHANNEL_CARDS.map((card) => (
                <ActionCard key={card.title} {...card} />
              ))}
            </div>
          </section>

          {/* 8. Pipeline tools */}
          <section id="tools" aria-labelledby="tools-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="tools-title" eyebrow="Tools · GitHub & Vercel" title="Pipeline tools" />
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
              <GitHubPanel />
              <VercelPanel />
            </div>
          </section>

          {/* 9. Muse panel + Money & laptop */}
          <section id="activity" aria-labelledby="activity-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <span id="finance" aria-hidden="true" className="block scroll-mt-[88px]" />
            <div className="flex flex-col items-start gap-6 lg:flex-row">
              <div className="w-full min-w-0 flex-1">
                <MusePanel />
              </div>
              <div className="w-full shrink-0 lg:w-[360px]">
                <MoneyCard />
              </div>
            </div>
          </section>

          {/* 10. Warm prospects */}
          <section id="prospects" aria-labelledby="prospects-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="prospects-title" eyebrow="Warm · Interested replies" title="Warm prospects" />
            <SectionCard pad="px-6 py-2">
              <div className="divide-y divide-border">
                {prospects.map((row) => (
                  <ProspectRow key={row.name} {...row} />
                ))}
                {prospects.length === 0 && (
                  <p className="py-4 text-sm text-muted">
                    No warm prospects match your search.
                  </p>
                )}
              </div>
            </SectionCard>
          </section>

          {/* 11. Workspace settings */}
          <section id="settings" aria-labelledby="settings-title" className="flex scroll-mt-[88px] flex-col gap-4">
            <SectionHeader id="settings-title" eyebrow="Workspace" title="Workspace settings" />
            <SettingsCard />
          </section>

          {/* 12. Footer */}
          <footer className="pt-2 text-center text-xs text-muted">
            Nosyra Digital · Figures as of Tuesday 8 December 2026 · Verify in Gmail Sent before
            sending anything.
          </footer>
        </main>
      </div>
    </div>
  );
}
