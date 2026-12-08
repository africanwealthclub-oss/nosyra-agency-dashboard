import SectionCard from "./SectionCard";

const EMAILS = [
  { date: "1 Dec", value: 1, height: 3 },
  { date: "2 Dec", value: 11, height: 3 },
  { date: "3 Dec", value: 349, height: 79 },
  { date: "4 Dec", value: 325, height: 74 },
  { date: "5 Dec", value: 584, height: 132 },
  { date: "6 Dec", value: 707, height: 160 },
  { date: "7 Dec", value: 199, height: 45 },
];

const PHASES = [
  { name: "Phase 1", amount: "GH¢14,000", length: 131 },
  { name: "Phase 2", amount: "GH¢26,000", length: 244 },
  { name: "Phase 3", amount: "GH¢32,000", length: 300 },
];

export function EmailsChart() {
  return (
    <SectionCard>
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-base font-semibold text-navy">
            Emails sent per day, 1–7 Dec 2026
          </h3>
          <p className="mt-1 text-[13px] text-muted">Total 2,176 emails</p>
        </div>
        <div
          role="img"
          aria-label="Bar chart of emails sent per day, 1 to 7 December 2026: 1, 11, 349, 325, 584, 707 and 199. Total 2,176 emails. 6 December is the peak day with 707."
          className="overflow-x-auto"
        >
          <div className="mx-auto flex w-max min-w-full items-end justify-center gap-2 pt-4">
          {EMAILS.map((bar) => (
            <div
              key={bar.date}
              className="flex w-9 shrink-0 flex-col items-center gap-1"
            >
              <p className="text-xs font-semibold tabular-nums text-navy">
                {bar.value}
              </p>
              <div
                style={{ height: `${bar.height}px` }}
                className={`w-full rounded ${bar.value === 707 ? "bg-navy" : "bg-cyan"}`}
              />
              <p className="text-xs text-muted">{bar.date}</p>
            </div>
          ))}
          </div>
        </div>
        <p className="text-xs text-muted">
          Bars start at zero. 6 Dec is the peak day (707).
        </p>
      </div>
    </SectionCard>
  );
}

export function HillsPhasesChart() {
  return (
    <SectionCard>
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-base font-semibold text-navy">Hills phases</h3>
          <p className="mt-1 text-[13px] text-muted">Total GH¢72,000</p>
        </div>
        <div
          role="img"
          aria-label="Horizontal bar chart of Hills phases: Phase 1 GH¢14,000, Phase 2 GH¢26,000, Phase 3 GH¢32,000. Total GH¢72,000."
        >
          <div className="flex flex-col justify-center gap-4 py-4">
          {PHASES.map((phase) => (
            <div key={phase.name} className="flex items-center gap-3">
              <p className="w-[70px] shrink-0 text-sm font-semibold text-ink">
                {phase.name}
              </p>
              {/* Bar lengths are proportional to phase / GH¢32,000: the track
                  caps at 300 px on desktop and shrinks with the card on phone
                  (§15.5 — re-composed, not shrunk). */}
              <div className="min-w-0 max-w-[300px] flex-1">
                <div
                  style={{ width: `${(phase.length / 300) * 100}%` }}
                  className={`h-5 rounded ${
                    phase.amount === "GH¢32,000" ? "bg-navy" : "bg-cyan"
                  }`}
                />
              </div>
              <p className="shrink-0 text-sm font-bold tabular-nums text-navy">
                {phase.amount}
              </p>
            </div>
          ))}
          </div>
        </div>
        <p className="text-xs text-muted">
          Phases — 50% to start, 50% on delivery.
        </p>
      </div>
    </SectionCard>
  );
}
