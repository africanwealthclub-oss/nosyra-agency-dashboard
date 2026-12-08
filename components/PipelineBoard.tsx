type DealCard = { name: string; note: string };

type Stage = {
  name: string;
  cards: DealCard[];
  summary?: { title: string; sub: string };
};

const STAGES: Stage[] = [
  { name: "Lead", cards: [] },
  {
    name: "Pitched",
    cards: [],
    summary: {
      title: "1,864 firms proven sent",
      sub: "292 sendable (upper bound, real ~200)",
    },
  },
  {
    name: "Interested",
    cards: [
      {
        name: "NESTGHANA",
        note: "Replied interested on WhatsApp 4 Dec; preview v2 not finished.",
      },
      {
        name: "SI Realtors GH",
        note: "Replied interested 4 Dec; public demo live, not confirmed sent.",
      },
      {
        name: "Livemas",
        note: "Replied 'Kindly Send' 6 Dec; preview live, message drafted, not confirmed sent.",
      },
    ],
  },
  { name: "Preview sent", cards: [] },
  {
    name: "Proposal",
    cards: [
      {
        name: "Hills Digital Institute",
        note: "Quotation GH¢72,000 ready, not confirmed sent.",
      },
      {
        name: "Awa Logistics",
        note: "Proposal GH¢115,000–131,000 sent; waiting on budget answer.",
      },
    ],
  },
  { name: "Deposit", cards: [] },
  { name: "Building", cards: [] },
  { name: "Live", cards: [] },
];

export default function PipelineBoard({
  onSelect,
}: {
  /** Opens the ProspectDetail modal for the tapped deal card. */
  onSelect?: (dealName: string) => void;
}) {
  const renderCards = (stage: Stage) => (
    <>
      {stage.summary && (
        <div className="flex flex-col gap-1 rounded-lg border border-border bg-surface p-2.5">
          <p className="text-[13px] font-semibold leading-[140%] text-navy">
            {stage.summary.title}
          </p>
          <p className="text-xs leading-[140%] text-muted">{stage.summary.sub}</p>
        </div>
      )}
      {stage.cards.map((card) =>
        onSelect ? (
          <button
            key={card.name}
            type="button"
            onClick={() => onSelect(card.name)}
            aria-label={`View details for ${card.name}`}
            className="flex w-full cursor-pointer flex-col items-start gap-1 rounded-lg border border-border bg-surface p-2 text-left hover:border-border-strong"
          >
            <span className="text-[13px] font-semibold leading-[140%] text-navy">
              {card.name}
            </span>
            <span className="text-xs leading-[130%] text-muted">{card.note}</span>
          </button>
        ) : (
          <div
            key={card.name}
            className="flex flex-col gap-1 rounded-lg border border-border bg-surface p-2"
          >
            <p className="text-[13px] font-semibold leading-[140%] text-navy">
              {card.name}
            </p>
            <p className="text-xs leading-[130%] text-muted">{card.note}</p>
          </div>
        ),
      )}
      {stage.cards.length + (stage.summary ? 1 : 0) === 0 && (
        <p className="py-2 text-center text-xs text-muted">No deals here yet</p>
      )}
    </>
  );

  const columnHead = (stage: Stage) => {
    const count = stage.cards.length + (stage.summary ? 1 : 0);
    return (
      <div className="flex items-center gap-2 px-1 pt-1">
        <p className="min-w-0 flex-1 truncate text-xs font-semibold text-navy">
          {stage.name}
        </p>
        <span className="shrink-0 rounded-pill bg-navy-soft px-1.5 py-0.5 text-xs font-semibold tabular-nums text-navy">
          {count}
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Desktop: 8 columns in one row; scrolls inside its wrapper below
          1144 px of content width (§15.5). */}
      <div className="hidden overflow-x-auto pb-1 lg:block">
        <div className="grid min-w-[1144px] grid-cols-8 gap-2">
          {STAGES.map((stage) => (
            <div
              key={stage.name}
              className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle p-2"
            >
              {columnHead(stage)}
              {renderCards(stage)}
            </div>
          ))}
        </div>
      </div>

      {/* Tablet + phone: vertically stacked stage sections, all 8 stages
          visible in stage order, no horizontal scroll (§15.5, §15.7). */}
      <div className="flex flex-col gap-3 lg:hidden">
        {STAGES.map((stage) => (
          <div
            key={stage.name}
            className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle p-3"
          >
            {columnHead(stage)}
            {renderCards(stage)}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 rounded-xl border border-border bg-surface-subtle p-4">
        <p className="text-[13px] leading-[150%] text-ink">
          Follow-ups: Touch 2 Sun 13 Dec (325), Mon 14 Dec (309), Tue 15 Dec (409);
          Touch 3 Thu 17 Dec; Touch 4 Tue 22 Dec
        </p>
        <p className="text-[13px] leading-[150%] text-ink">
          X @nosyradigital: Day 1 fully scheduled; Day 2 has 11 posts still
          unscheduled; Days 3–7 unscheduled.
        </p>
      </div>
    </div>
  );
}
