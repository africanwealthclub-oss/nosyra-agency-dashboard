import SectionCard from "./SectionCard";

const DONE: { date: string; text: string }[] = [
  { date: "8 Dec 09:51", text: "Zeke Page rechecked: 3 followers, egusi reel 0 reactions / 0 comments / 0 shares" },
  { date: "8 Dec 08:30", text: "Day 8 egusi reel posted to Facebook" },
  { date: "8 Dec", text: "Master reconciled against Gmail Sent: 703 flipped to SENT, 6 to BOUNCED" },
  { date: "7 Dec", text: "Test batch sent: 133 emails to 131 firms" },
  { date: "7 Dec", text: "Lines of Faith intro v3 posted to Instagram" },
  { date: "7 Dec", text: "4 demos rebuilt in FigCraft" },
  { date: "6 Dec", text: "Glow & Grace demo verified live" },
  { date: "5 Dec", text: "Follow-ups shifted +7 days" },
];

const SCHEDULED: { date: string; text: string }[] = [
  { date: "Daily 08:00", text: "Morning replies check, all 7 Gmail accounts" },
  { date: "Mon 08:00", text: "Weekly delivery report" },
  { date: "Sun 08:00", text: "Master dedup refresh" },
  { date: "Sat 12 Dec", text: "Touch 2 prep, Dec 2 cohort" },
  { date: "Sun 13 Dec", text: "Touch 2, Dec 3 cohort (325)" },
  { date: "Mon 14 Dec", text: "Touch 2, Dec 7 cohort (309)" },
  { date: "Tue 15 Dec", text: "Touch 2, Dec 8 cohort (409)" },
  { date: "Wed 16 Dec", text: "Lee Engineering retry" },
  { date: "Thu 17 Dec", text: "Touch 3" },
  { date: "Tue 22 Dec", text: "Touch 4" },
  { date: "12 Jan 2027", text: "Terra Nua follow-up" },
];

function FeedRow({ date, text }: { date: string; text: string }) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <span
        aria-hidden="true"
        className="mt-2 h-2 w-2 shrink-0 rounded-[2px] bg-cyan"
      />
      <p className="w-[110px] shrink-0 text-[13px] font-semibold text-navy">
        {date}
      </p>
      <p className="min-w-0 flex-1 text-sm leading-[150%] text-ink">{text}</p>
    </div>
  );
}

export default function MusePanel() {
  return (
    <SectionCard>
      <div className="flex flex-col">
        <h3 id="activity-title" className="pb-1 text-base font-semibold text-navy">
          What Muse runs for the agency
        </h3>

        <p className="pt-3 text-xs font-semibold text-muted">Done</p>
        <div className="divide-y divide-border">
          {DONE.map((row) => (
            <FeedRow key={`${row.date}-${row.text}`} {...row} />
          ))}
        </div>

        <p className="border-t border-border pt-3 text-xs font-semibold text-muted">
          Scheduled
        </p>
        <div className="divide-y divide-border">
          {SCHEDULED.map((row) => (
            <FeedRow key={`${row.date}-${row.text}`} {...row} />
          ))}
        </div>

        <div className="mt-4 rounded-lg bg-surface-subtle p-3">
          <p className="text-[13px] leading-[150%] text-ink">
            Next up: send Hills quotation (PDF only) · re-link
            nosyradigital01@gmail.com · finish NESTGHANA preview v2
          </p>
        </div>
      </div>
    </SectionCard>
  );
}
