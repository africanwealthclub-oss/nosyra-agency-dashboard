"use client";

import { useState } from "react";
import PipelineBoard from "@/components/PipelineBoard";
import SectionHeader from "@/components/SectionHeader";
import StatCard from "@/components/StatCard";
import { ProspectDetailModal } from "@/components/modals";
import { CLIENTS, KPIS, type Client } from "@/lib/data";

/** Outreach (§15.1): KPI strip, full 8-stage pipeline board, follow-up strip. */
export default function OutreachPage() {
  const [selected, setSelected] = useState<Client | null>(null);

  return (
    <>
      <section aria-labelledby="outreach-title" className="flex flex-col gap-4">
        <SectionHeader id="outreach-title" eyebrow="Pipeline · Email outreach" title="Outreach pipeline" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {KPIS.map((kpi) => (
            <StatCard key={kpi.label} {...kpi} />
          ))}
        </div>
      </section>

      <section aria-labelledby="pipeline-title" className="flex flex-col gap-4">
        <SectionHeader id="pipeline-title" eyebrow="Pipeline · Deals in motion" title="Pipeline board" />
        <PipelineBoard
          onSelect={(dealName) =>
            setSelected(CLIENTS.find((client) => client.name === dealName) ?? null)
          }
        />
        <p className="text-[13px] text-muted">
          Tap a deal card to view its detail — opens as a popup, not a new page.
        </p>
      </section>

      {selected && (
        <ProspectDetailModal deal={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
