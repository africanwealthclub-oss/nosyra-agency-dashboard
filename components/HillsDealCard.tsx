import Badge from "./Badge";
import SectionCard from "./SectionCard";
import { PHASES } from "@/lib/data";

/** Hills deal card (§6.2) — the signature card, used on Overview and Finance. */
export default function HillsDealCard() {
  return (
    <SectionCard>
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-bold text-navy">
            Hills Digital Institute — e-learning platform
          </h3>
          <Badge status="Ready" />
        </div>
        <div className="flex flex-col gap-6 md:flex-row">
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
          <div aria-hidden="true" className="hidden w-px shrink-0 bg-border md:block" />
          <div aria-hidden="true" className="h-px bg-border md:hidden" />
          <div className="flex flex-col md:w-[340px] md:shrink-0">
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
  );
}
