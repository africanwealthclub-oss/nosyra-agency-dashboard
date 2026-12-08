import SectionCard from "./SectionCard";

const SETTINGS: { key: string; value: string }[] = [
  { key: "Sending accounts", value: "7 Gmail accounts, 100/day each" },
  { key: "Approvals", value: "Batches of 8 only" },
  { key: "Timezone", value: "Africa/Lagos (WAT)" },
  { key: "Currency rate", value: "GH₵11.90 = US$1 (7 Dec 2026)" },
  { key: "Dashboard data as of", value: "Tuesday 8 December 2026" },
];

export default function SettingsCard() {
  return (
    <SectionCard>
      <div className="divide-y divide-border">
        {SETTINGS.map((row) => (
          <div key={row.key} className="flex items-baseline gap-4 py-3 first:pt-0 last:pb-0">
            <p className="w-[140px] shrink-0 text-[13px] font-semibold text-muted lg:w-[220px]">
              {row.key}
            </p>
            <p className="min-w-0 flex-1 text-sm text-ink">{row.value}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
