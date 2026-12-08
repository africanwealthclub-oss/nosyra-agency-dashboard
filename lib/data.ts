import type { BadgeStatus } from "@/components/Badge";

/** Shared dashboard data — every figure copied exactly from the brief (8 Dec 2026). */

export type DetailField = {
  label: string;
  value: string;
  /** Renders the value as a link to this URL. */
  href?: string;
  /** Renders the value bold navy (prices). */
  strong?: boolean;
};

export const TODAY_CARDS: {
  badge: BadgeStatus;
  title: string;
  body: string;
  meta: string;
}[] = [
  {
    badge: "Ready",
    title: "Send the Hills quotation",
    body: "PDF only. The quotation is ready — build price GH¢72,000, first payment GH¢25,347. Not confirmed sent.",
    meta: "Next: send the PDF, then confirm it was sent.",
  },
  {
    badge: "Live today",
    title: "Zeke charity-shop reel — 14:30",
    body: "Day 8 charity-shop reel goes out at 14:30 Lagos. The egusi reel posted at 08:30 today.",
    meta: "Facebook Page · Zeke Adaro",
  },
  {
    badge: "Action needed",
    title: "Re-link nosyradigital01@gmail.com",
    body: "Sign-in expired. About 164 sends from this account are unverified until it is re-linked.",
    meta: "Gmail account 01 of 7",
  },
];

export const KPIS = [
  { label: "Firms proven sent", value: "1,864", sub: "2–8 Dec 2026" },
  { label: "Bounced", value: "52", sub: "Do not re-send" },
  {
    label: "Sendable (upper bound)",
    value: "292",
    sub: "Real total ~200 · ~164 from 01 unverified",
  },
  { label: "Sending capacity", value: "7 × 100 / day", sub: "7 Gmail accounts" },
];

export const PHASES = [
  { name: "Phase 1", amount: "GH¢14,000" },
  { name: "Phase 2", amount: "GH¢26,000" },
  { name: "Phase 3", amount: "GH¢32,000" },
];

export type Channel = {
  id: string;
  badge: BadgeStatus;
  title: string;
  body: string;
  meta: string;
  modalTitle: string;
  fields: DetailField[];
};

export const CHANNELS: Channel[] = [
  {
    id: "zeke",
    badge: "Live today",
    title: "Zeke Adaro — Facebook Page",
    body: "3 followers · 0 following (verified 8 Dec, 09:51). Day 8 egusi reel posted today 08:30. Charity-shop reel at 14:30 today. 90-day calendar: Day 1 = 1 Dec 2026.",
    meta: "Zeke Adaro · Lagos roots, London life",
    modalTitle: "Zeke Adaro — Facebook Page",
    fields: [
      { label: "Channel", value: "Facebook Page · Zeke Adaro" },
      {
        label: "Followers",
        value: "3 followers · 0 following (verified 8 Dec, 09:51)",
      },
      {
        label: "Today",
        value: "Day 8 egusi reel posted 08:30 · charity-shop reel at 14:30",
      },
      { label: "Calendar", value: "90-day calendar: Day 1 = 1 Dec 2026" },
    ],
  },
  {
    id: "lines-of-faith",
    badge: "Blocked",
    title: "Lines of Faith — Instagram",
    body: "@linesoffaithdaily locked behind mobile verification. David & Goliath video ready (88.6s) but not posted. Week 1 Days 2–7 videos built.",
    meta: "Instagram · @linesoffaithdaily",
    modalTitle: "Lines of Faith — Instagram",
    fields: [
      { label: "Channel", value: "Instagram · @linesoffaithdaily" },
      { label: "Status", value: "Locked behind mobile verification" },
      {
        label: "Today",
        value: "David & Goliath video ready (88.6s) but not posted",
      },
      { label: "Videos", value: "Week 1 Days 2–7 videos built" },
    ],
  },
  {
    id: "x",
    badge: "Behind",
    title: "X — @nosyradigital",
    body: "Day 2: 11 posts still unscheduled. Days 3–7 unscheduled.",
    meta: "X · @nosyradigital",
    modalTitle: "X — @nosyradigital",
    fields: [
      { label: "Channel", value: "X · @nosyradigital" },
      { label: "Day 1", value: "Fully scheduled" },
      { label: "Day 2", value: "11 posts still unscheduled" },
      { label: "Days 3–7", value: "Unscheduled" },
    ],
  },
  {
    id: "weeknight-table",
    badge: "In progress",
    title: "Weeknight Table — Pinterest",
    body: "28 recipes live. 7 of 30 pins published. 23 pins remaining (5, 7–14, 17–30).",
    meta: "Pinterest · The Weeknight Table",
    modalTitle: "Weeknight Table — Pinterest",
    fields: [
      { label: "Channel", value: "Pinterest · The Weeknight Table" },
      { label: "Recipes", value: "28 recipes live" },
      { label: "Pins", value: "7 of 30 pins published" },
      { label: "Remaining", value: "23 pins remaining (5, 7–14, 17–30)" },
    ],
  },
];

export type Client = {
  id: string;
  name: string;
  stage: "Interested" | "Proposal";
  note: string;
  status: string;
  fields: DetailField[];
};

export const CLIENTS: Client[] = [
  {
    id: "livemas",
    name: "Livemas",
    stage: "Interested",
    note: "Replied 'Kindly Send' 6 Dec; preview live, message drafted, not confirmed sent.",
    status: "Preview live",
    fields: [
      { label: "Stage", value: "Interested" },
      { label: "First reply", value: "Replied 'Kindly Send' 6 Dec" },
      { label: "Preview", value: "Preview live" },
      { label: "Client message", value: "Drafted, not confirmed sent" },
      {
        label: "Preview link",
        value: "https://livemasrealestate-u86t.vercel.app/",
        href: "https://livemasrealestate-u86t.vercel.app/",
      },
    ],
  },
  {
    id: "nestghana",
    name: "NESTGHANA",
    stage: "Interested",
    note: "Replied interested on WhatsApp 4 Dec; preview v2 not finished.",
    status: "In progress",
    fields: [
      { label: "Stage", value: "Interested" },
      { label: "First reply", value: "Replied interested on WhatsApp 4 Dec" },
      { label: "Preview", value: "Preview v2 not finished" },
    ],
  },
  {
    id: "si-realtors",
    name: "SI Realtors GH",
    stage: "Interested",
    note: "Replied interested 4 Dec; public demo live, not confirmed sent.",
    status: "Demo live",
    fields: [
      { label: "Stage", value: "Interested" },
      { label: "First reply", value: "Replied interested 4 Dec" },
      {
        label: "Public demo",
        value: "https://sirealtorsgh-virid.vercel.app",
        href: "https://sirealtorsgh-virid.vercel.app",
      },
      { label: "Admin link", value: "Unconfirmed" },
    ],
  },
  {
    id: "awa",
    name: "Awa Logistics",
    stage: "Proposal",
    note: "Proposal GH¢115,000–131,000 sent; waiting on budget answer.",
    status: "Waiting",
    fields: [
      { label: "Stage", value: "Proposal" },
      { label: "Proposal", value: "GH¢115,000–131,000 sent" },
      {
        label: "Preview",
        value: "https://awalogisitics-trnq.vercel.app/",
        href: "https://awalogisitics-trnq.vercel.app/",
      },
      {
        label: "Status",
        value: "Waiting on their budget answer — do not discount",
      },
    ],
  },
  {
    id: "hills",
    name: "Hills Digital Institute",
    stage: "Proposal",
    note: "Quotation GH¢72,000 ready, not confirmed sent.",
    status: "Quotation ready",
    fields: [
      { label: "Stage", value: "Proposal" },
      { label: "Build price", value: "GH¢72,000", strong: true },
      {
        label: "First payment on approval",
        value: "GH¢25,347 (US$2,130)",
        strong: true,
      },
      {
        label: "Phases",
        value:
          "GH¢14,000 / GH¢26,000 / GH¢32,000 — 50% to start, 50% on delivery",
      },
      { label: "Timeline", value: "8–12 weeks from approval" },
      { label: "Status", value: "Quotation ready — not confirmed sent" },
    ],
  },
];

export const LINK_CARDS: {
  title: string;
  body: string;
  href: string;
  target: string;
}[] = [
  {
    title: "Outreach",
    body: "1,864 firms proven sent · 292 sendable",
    href: "/outreach",
    target: "Outreach",
  },
  {
    title: "Finance",
    body: "Hills build GH¢72,000 · first payment GH¢25,347",
    href: "/finance",
    target: "Finance",
  },
  {
    title: "Clients",
    body: "5 warm prospects · Hills in Proposal",
    href: "/clients",
    target: "Clients",
  },
  {
    title: "Follow-ups",
    body: "Next: Touch 2 Sat 12 Dec · 325 firms Sun 13 Dec",
    href: "/follow-ups",
    target: "Follow-ups",
  },
  {
    title: "Content",
    body: "Zeke reel 14:30 today · 11 X posts unscheduled",
    href: "/content",
    target: "Content",
  },
];

export const PAYMENT_SCHEDULE: {
  rows: { label: string; amount: string; sub?: string[] }[];
  totalLabel: string;
  total: string;
  footnote: string;
} = {
  rows: [
    {
      label: "On approval",
      amount: "GH¢25,347 (US$2,130)",
      sub: [
        "GH¢7,000 — Phase 1 first half",
        "GH¢18,214 — first-year hosting",
        "GH¢133 — domain (.com)",
      ],
    },
    { label: "Phase 1 delivery", amount: "GH¢7,000" },
    { label: "Phase 2 start", amount: "GH¢13,000" },
    { label: "Phase 2 delivery", amount: "GH¢13,000" },
    { label: "Phase 3 start", amount: "GH¢16,000" },
    { label: "Phase 3 delivery", amount: "GH¢16,000" },
  ],
  totalLabel: "First-year total",
  total: "GH¢90,347",
  footnote:
    "Phase amounts split 50% to start, 50% on delivery. Rate GH₵11.90 = US$1 (7 Dec 2026).",
};
