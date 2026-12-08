"use client";

import { useState } from "react";
import SectionCard from "./SectionCard";
import { IconLink } from "./icons";

const REPOS: { repo: string; status: string }[] = [
  { repo: "africanwealthclub-oss/glow-grace-booking", status: "Not wired — recorded only" },
  { repo: "africanwealthclub-oss/kenya-salon-booking", status: "Not wired — recorded only" },
  { repo: "africanwealthclub-oss/the-weeknight-table", status: "Not wired — recorded only" },
  { repo: "nosyradigital8-gif/livemasrealestate", status: "Not wired — recorded only" },
  { repo: "nosyradigital8-gif/sirealtorsgh-", status: "Not wired — recorded only" },
  { repo: "nosyradigital8-gif/nestghana", status: "Not wired — recorded only" },
  { repo: "africanwealthclub-oss/nosyra-agency-dashboard", status: "Not wired — recorded only" },
];

const DEPLOYS: { project: string; url: string }[] = [
  { project: "glow-grace-booking", url: "https://glow-grace-booking-dave-da3c.vercel.app" },
  { project: "kenya-salon-booking", url: "https://kenya-salon-booking-dave-da3c.vercel.app" },
  { project: "the-weeknight-table", url: "https://the-weeknight-table-dave-da3c.vercel.app" },
  { project: "adom-stores", url: "https://adom-stores-shop-dave-da3c.vercel.app" },
  { project: "adwoas-kitchen", url: "https://adwoas-kitchen-ordering-dave-da3c.vercel.app" },
  { project: "fie-pa-homes", url: "https://fie-pa-homes-dave-da3c.vercel.app" },
  { project: "kyekye-logistics", url: "https://kyekye-logistics-dave-da3c.vercel.app" },
  { project: "livemasrealestate", url: "https://livemasrealestate-u86t.vercel.app/" },
  { project: "sirealtorsgh", url: "https://sirealtorsgh-virid.vercel.app" },
  { project: "nestghana", url: "https://nestghana.vercel.app/" },
  { project: "awalogistics", url: "https://awalogisitics-trnq.vercel.app/" },
];

/**
 * Token wiring row (§15.9). Visual only: the token is never stored and no
 * request is made — submitting just clears the field. Live status appears
 * once a token is connected behind a real wiring step.
 */
function TokenWireRow({
  id,
  label,
  placeholder,
}: {
  id: string;
  label: string;
  placeholder: string;
}) {
  const [token, setToken] = useState("");
  return (
    <form
      className="mt-4"
      onSubmit={(event) => {
        event.preventDefault();
        setToken("");
      }}
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <input
          id={id}
          type="password"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 text-sm text-ink placeholder:text-muted focus:border-cyan-dark focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-deep"
        >
          Connect
        </button>
      </div>
      <p className="mt-2 text-xs leading-[150%] text-muted">
        Live status appears once a token is connected.
      </p>
    </form>
  );
}

export function GitHubPanel() {
  return (
    <SectionCard>
      <div className="flex flex-col">
        <h3 className="pb-2 text-base font-semibold text-navy">GitHub</h3>
        <div className="divide-y divide-border">
          {REPOS.map((row) => {
            return (
              <div key={row.repo} className="flex items-center gap-2.5 py-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-3.5 w-3.5 shrink-0 items-center justify-center text-muted"
                >
                  <IconLink size={14} />
                </span>
                <a
                  href={`https://github.com/${row.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 flex-1 truncate text-[13px] font-semibold text-navy"
                >
                  {row.repo}
                </a>
                <p className="shrink-0 text-xs font-semibold text-muted">
                  {row.status}
                </p>
              </div>
            );
          })}
        </div>
        <p className="pt-3 text-xs leading-[150%] text-muted">
          Live status: not wired — recorded only. Wire a GitHub token to show live
          status per repo.
        </p>
        <TokenWireRow
          id="github-token"
          label="GitHub personal access token"
          placeholder="Paste a GitHub personal access token…"
        />
      </div>
    </SectionCard>
  );
}

export function VercelPanel() {
  return (
    <SectionCard>
      <div className="flex flex-col">
        <h3 className="pb-2 text-base font-semibold text-navy">Vercel</h3>
        <div className="divide-y divide-border">
          {DEPLOYS.map((row) => (
            <div key={row.project} className="flex flex-col gap-0.5 py-2.5">
              <div className="flex items-center gap-3">
                <a
                  href={row.url}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 flex-1 truncate text-[13px] font-semibold text-navy"
                >
                  {row.project}
                </a>
                <p className="shrink-0 text-xs font-semibold text-success">
                  Live — checked 8 Dec 2026
                </p>
              </div>
              <a
                href={row.url}
                target="_blank"
                rel="noreferrer"
                className="block truncate text-xs text-muted"
              >
                {row.url}
              </a>
            </div>
          ))}
        </div>
        <p className="pt-3 text-xs leading-[150%] text-muted">
          Status checked 8 Dec 2026 — recorded, not live. Wire the Vercel API to show
          live status.
        </p>
        <TokenWireRow
          id="vercel-token"
          label="Vercel API token"
          placeholder="Paste a Vercel API token…"
        />
      </div>
    </SectionCard>
  );
}
