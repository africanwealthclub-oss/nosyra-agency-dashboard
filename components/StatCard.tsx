export default function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 rounded-card border border-border bg-surface p-5 shadow-card">
      <p className="text-[13px] font-semibold text-muted">{label}</p>
      <p className="font-display text-[30px] font-bold leading-none tabular-nums text-navy">
        {value}
      </p>
      <p className="text-[13px] text-muted">{sub}</p>
    </div>
  );
}
