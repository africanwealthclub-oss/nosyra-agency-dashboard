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

export default function FollowUpTable({ query }: { query: string }) {
  const needle = query.trim().toLowerCase();
  const rows = needle
    ? FOLLOW_UPS.filter((row) =>
        [row.date, row.touch, row.cohort, row.firms, row.status]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      )
    : FOLLOW_UPS;

  return (
    <SectionCard>
      <div className="flex flex-col gap-4">
        <h3 id="followups-title" className="text-base font-semibold text-navy">Follow-up timeline</h3>
        <div className="overflow-x-auto">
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
                <tr key={`${row.date}-${row.touch}`}>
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
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-sm text-muted">
                    No follow-up rows match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SectionCard>
  );
}
