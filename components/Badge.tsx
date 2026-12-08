export type BadgeStatus =
  | "Ready"
  | "Live today"
  | "Action needed"
  | "Blocked"
  | "Waiting"
  | "Behind"
  | "In progress";

const FILL: Record<BadgeStatus, string> = {
  Ready: "bg-success",
  "Live today": "bg-navy",
  "Action needed": "bg-cyan-dark",
  Blocked: "bg-danger",
  Waiting: "bg-warning",
  Behind: "bg-warning",
  "In progress": "bg-cyan-dark",
};

export default function Badge({ status }: { status: BadgeStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-pill px-3 py-[5px] text-xs font-semibold text-white ${FILL[status]}`}
    >
      {status}
    </span>
  );
}
