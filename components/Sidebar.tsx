import {
  IconClock,
  IconGrid,
  IconPenLine,
  IconSend,
  IconSettings,
  IconUsers,
  IconWallet,
} from "./icons";

export type NavId =
  | "overview"
  | "clients"
  | "outreach"
  | "followups"
  | "content"
  | "finance"
  | "settings";

export const NAV_ITEMS: {
  id: NavId;
  label: string;
  href: string;
  Icon: (props: { size?: number; className?: string }) => React.ReactNode;
}[] = [
  { id: "overview", label: "Overview", href: "/", Icon: IconGrid },
  { id: "clients", label: "Clients", href: "/clients", Icon: IconUsers },
  { id: "outreach", label: "Outreach", href: "/outreach", Icon: IconSend },
  { id: "followups", label: "Follow-ups", href: "/follow-ups", Icon: IconClock },
  { id: "content", label: "Content", href: "/content", Icon: IconPenLine },
  { id: "finance", label: "Finance", href: "/finance", Icon: IconWallet },
  { id: "settings", label: "Settings", href: "/settings", Icon: IconSettings },
];

export default function Sidebar({
  active,
  onNavigate,
}: {
  active: NavId;
  onNavigate?: (id: NavId) => void;
}) {
  return (
    <div className="flex h-full w-full flex-col gap-5 bg-navy p-5">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan font-display text-[22px] font-bold leading-none text-white"
        >
          N
        </div>
        <div className="min-w-0">
          <p className="font-display text-base font-bold leading-tight text-white">
            Nosyra Digital
          </p>
          <p className="text-xs text-pale">Agency dashboard</p>
        </div>
      </div>

      <nav aria-label="Dashboard sections" className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, href, Icon }) => {
          const isActive = id === active;
          return (
            <a
              key={id}
              href={href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onNavigate?.(id)}
              className={`relative flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                isActive
                  ? "bg-navy-deep font-semibold text-white"
                  : "font-normal text-pale"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-sm bg-cyan"
                />
              )}
              <Icon
                size={16}
                className={isActive ? "shrink-0 text-cyan" : "shrink-0 text-[#E8EEF2]"}
              />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-xl bg-navy-deep p-3">
        <div
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan text-[13px] font-bold text-white"
        >
          OC
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-white">
            Obi Chinonso David
          </p>
          <p className="text-xs text-pale">Founder, Lagos</p>
        </div>
      </div>
    </div>
  );
}
