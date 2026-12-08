import Badge, { type BadgeStatus } from "./Badge";

export default function ActionCard({
  badge,
  title,
  body,
  meta,
}: {
  badge: BadgeStatus;
  title: string;
  body: string;
  meta: string;
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-card border border-border bg-surface p-5 shadow-card">
      <Badge status={badge} />
      <h3 className="text-base font-semibold leading-[140%] text-navy">{title}</h3>
      <p className="text-sm leading-[150%] text-muted">{body}</p>
      <p className="text-xs font-semibold text-cyan-dark">{meta}</p>
    </div>
  );
}
