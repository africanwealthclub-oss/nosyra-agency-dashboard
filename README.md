# Nosyra Agency Dashboard

Internal pipeline tool for Nosyra Digital (Obi Chinonso David, Lagos).
One-page Next.js dashboard over the agency's real pipeline data:
outreach, follow-ups, Hills Digital Institute deal, content channels,
money and laptop plan, plus GitHub / Vercel / Muse panels.

## Stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS v4
- No database, no auth surface — static read-only page over recorded data
- Minimal dependencies: `next`, `react`, `react-dom`

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # production build (must pass before any push)
npm run start
```

## Data

All figures are the agency's recorded data as of Tue 8 Dec 2026
(1,864 firms proven sent, 52 bounced, 292 sendable upper bound;
Hills build GH¢72,000; follow-up dates Dec 2026 – Jan 2027).
GitHub and Vercel panels show recorded status and links, clearly marked
as not live-wired; see `components/ToolsPanels.tsx` for the wiring fields.

## Deploy

Vercel project `nosyra-agency-dashboard` (team Dave).
New Vercel projects inherit deployment protection: set
`ssoProtection` and `passwordProtection` to null right after creating
a project, then verify the public URL loads with no login wall.
This project does not auto-deploy on GitHub push — deploy manually
after pushes and verify the deployment reflects the pushed code.

## Design

Design source lives in `design/` (FigCraft file, spec, tokens, previews)
and is intentionally not pushed — the GitHub push path is text-only
and the design files are binary/heavy.
