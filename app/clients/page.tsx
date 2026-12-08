"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { ClientDetailModal } from "@/components/modals";
import { CLIENTS, type Client } from "@/lib/data";

function StageChip({ stage }: { stage: Client["stage"] }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-pill px-3 py-[5px] text-xs font-semibold text-white ${
        stage === "Interested" ? "bg-cyan-dark" : "bg-navy"
      }`}
    >
      {stage}
    </span>
  );
}

/** Clients (§15.1): 5 warm-prospect cards, each with a pipeline-stage chip. */
export default function ClientsPage() {
  const [selected, setSelected] = useState<Client | null>(null);

  const openClient = (client: Client) => setSelected(client);
  const onCardKeyDown = (event: React.KeyboardEvent, client: Client) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openClient(client);
    }
  };

  return (
    <>
      <section aria-labelledby="clients-title" className="flex flex-col gap-4">
        <SectionHeader id="clients-title" eyebrow="Warm · Interested replies" title="Clients" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CLIENTS.map((client) => (
            <article
              key={client.name}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${client.name}`}
              onClick={() => openClient(client)}
              onKeyDown={(event) => onCardKeyDown(event, client)}
              className="flex cursor-pointer flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-card hover:border-border-strong"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold leading-[140%] text-navy">
                  {client.name}
                </h3>
                <StageChip stage={client.stage} />
              </div>
              <p className="text-sm leading-[150%] text-muted">{client.note}</p>
              <div className="mt-auto flex items-baseline justify-between gap-3 pt-1">
                <p className="text-[13px] font-semibold text-cyan-dark">
                  {client.status}
                </p>
                <p className="text-[13px] font-semibold text-cyan-dark">
                  View details ›
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="text-[13px] text-muted">
          Tap a card to view its detail — opens as a popup, not a new page.
        </p>
      </section>

      {selected && (
        <ClientDetailModal client={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
