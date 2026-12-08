import Link from "next/link";
import { IconLink } from "./icons";

/** Overview link card (§15.3) — navigates to a screen, never opens a modal. */
export default function LinkCard({
  title,
  body,
  href,
  target,
}: {
  title: string;
  body: string;
  href: string;
  target: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col items-start gap-3 rounded-card border border-border bg-surface p-5 shadow-card transition-colors hover:border-border-strong"
    >
      <span aria-hidden="true" className="text-navy">
        <IconLink size={16} />
      </span>
      <span className="text-base font-semibold leading-[140%] text-navy">{title}</span>
      <span className="text-[13px] leading-[150%] text-muted">{body}</span>
      <span className="text-[13px] font-semibold text-cyan-dark">View {target} ›</span>
    </Link>
  );
}
