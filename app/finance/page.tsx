import HillsDealCard from "@/components/HillsDealCard";
import MoneyCard from "@/components/MoneyCard";
import SectionCard from "@/components/SectionCard";
import SectionHeader from "@/components/SectionHeader";
import { PAYMENT_SCHEDULE } from "@/lib/data";

/** Finance (§15.1): money & laptop card, Hills deal card, payment schedule. */
export default function FinancePage() {
  return (
    <>
      <section aria-labelledby="money-title" className="flex flex-col gap-4">
        <SectionHeader id="money-title" eyebrow="Money · After Hills pays" title="Money & laptop" />
        <MoneyCard />
      </section>

      <section aria-labelledby="hills-title" className="flex flex-col gap-4">
        <SectionHeader id="hills-title" eyebrow="Big deal · Hills Digital Institute, Ghana" title="Hills deal" />
        <HillsDealCard />
      </section>

      <section aria-labelledby="schedule-title" className="flex flex-col gap-4">
        <SectionHeader id="schedule-title" eyebrow="Payments · Hills Digital Institute" title="Payment schedule" />
        <SectionCard>
          <div className="divide-y divide-border">
            {PAYMENT_SCHEDULE.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{row.label}</p>
                  {row.sub?.map((line) => (
                    <p key={line} className="mt-0.5 text-[13px] text-muted">
                      {line}
                    </p>
                  ))}
                </div>
                <p className="shrink-0 text-sm font-bold tabular-nums text-navy">
                  {row.amount}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-border pt-4">
            <p className="text-sm font-semibold text-navy">{PAYMENT_SCHEDULE.totalLabel}</p>
            <p className="font-display text-xl font-bold tabular-nums text-navy">
              {PAYMENT_SCHEDULE.total}
            </p>
          </div>
          <p className="mt-4 text-xs leading-[150%] text-muted">
            {PAYMENT_SCHEDULE.footnote}
          </p>
        </SectionCard>
      </section>
    </>
  );
}
