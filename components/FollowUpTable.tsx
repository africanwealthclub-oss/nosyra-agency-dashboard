import SectionCard from "./SectionCard";

export type FollowUpRow = {
  date: string;
  touch: string;
  cohort: string;
  firms: string;
  status: string;
};

export const FOLLOW_UPS: FollowUpRow[] = [
  { date: "Sat 12 Dec", touch: "Touch 2", cohort: "Dec 2 cohort", firms: "10 firms", status: "—" },
  { date: "Sun 13 Dec", touch: "Touch 2", cohort: "Dec 3 cohort", firms: "325 firms", status: "—" },
  { date: "Mon 14 Dec", touch: "Touch 2", cohort: "Dec 7 cohort", firms: "309 firms", status: "—" },
  { date: "Tue 15 Dec", touch: "Touch 2", cohort: "Dec 8 cohort", firms: "409 firms", status: "—" },
  { date: "Wed 16 Dec", touch: "Lee Engineering retry", cohort: "—", firms: "—", status: "Retry" },
  { date: "Thu 17 Dec", touch: "Touch 3", cohort: "All cohorts", firms: "—", status: "—" },
  { date: "Tue 22 Dec", touch: "Touch 4", cohort: "All cohorts", firms: "—", status: "—" },
  { date: "Tue 12 Jan 2027", touch: "Terra Nua", cohort: "—", firms: "—", status: "Delayed" },
];

export default function FollowUpTable({
  onSelect,
}: {
  /** Opens the FollowUpDetail modal for the tapped row. */
  onSelect?: (row: FollowUpRow) => void;
}) {
  const rows = FOLLOW_UPS;

  const openRow = (row: FollowUpRow) => onSelect?.(row);
  const onRowKeyDown = (event: React.KeyboardEvent, row: FollowUpRow) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openRow(row);
    }
  };

  return (
    <SectionCard>
      <div className="flex flex-col gap-4">
        <h3 className="text-base font-semibold text-navy">Follow-up timeline</h3>

        {/* Desktop + tablet: full DataTable (§15.5 — kept at 768, it fits). */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <colgroup>
              <col className="w-[110px]" />
              <col className="w-[150px]" />
              <col />
              <col className="w-20" />
              <col className="w-[110px]" />
            </colgroup>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="pb-2 pr-4 text-xs font-semibold text-muted">Date</th>
                <th scope="col" className="pb-2 pr-4 text-xs font-semibold text-muted">Touch</th>
                <th scope="col" className="pb-2 pr-4 text-xs font-semibold text-muted">Cohort</th>
                <th scope="col" className="pb-2 pr-4 text-right text-xs font-semibold text-muted">Firms</th>
                <th scope="col" className="pb-2 text-xs font-semibold text-muted">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => (
                <tr
                  key={`${row.date}-${row.touch}`}
                  onClick={() => openRow(row)}
                  onKeyDown={(event) => onRowKeyDown(event, row)}
                  tabIndex={onSelect ? 0 : undefined}
                  role={onSelect ? "button" : undefined}
                  aria-label={
                    onSelect
                      ? `View details for ${row.touch}, ${row.date}`
                      : undefined
                  }
                  className={onSelect ? "cursor-pointer hover:bg-surface-subtle" : undefined}
                >
                  <td className="py-3 pr-4 text-[13px] font-semibold text-navy">
                    {row.date}
                  </td>
                  <td className="py-3 pr-4 text-sm font-semibold text-ink">
                    {row.touch}
                  </td>
                  <td className="py-3 pr-4 text-[13px] text-muted">{row.cohort}</td>
                  <td className="py-3 pr-4 text-right text-[13px] text-ink">
                    {row.firms}
                  </td>
                  <td
                    className={`py-3 text-[13px] font-semibold ${
                      row.status === "—" ? "text-muted" : "text-cyan-dark"
                    }`}
                  >
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phone: stacked cards, one per row — 5 columns do not fit 390 px
            (§15.5, §15.7). */}
        <div className="flex flex-col gap-3 md:hidden">
          {rows.map((row) => (
            <button
              key={`${row.date}-${row.touch}`}
              type="button"
              onClick={() => openRow(row)}
              aria-label={`View details for ${row.touch}, ${row.date}`}
              className="flex w-full flex-col gap-1 rounded-xl border border-border bg-surface p-4 text-left"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-semibold text-navy">{row.date}</span>
                <span
                  className={`text-[13px] font-semibold ${
                    row.status === "—" ? "text-muted" : "text-cyan-dark"
                  }`}
                >
                  {row.status}
                </span>
              </span>
              <span className="text-sm font-semibold text-ink">{row.touch}</span>
              {row.cohort !== "—" && (
                <span className="text-[13px] text-muted">{row.cohort}</span>
              )}
              {row.firms !== "—" && (
                <span className="text-[13px] text-ink">{row.firms}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
