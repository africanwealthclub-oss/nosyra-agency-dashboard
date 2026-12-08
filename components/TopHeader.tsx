import { useState, type RefObject } from "react";
import { IconClose, IconMenu, IconSearch } from "./icons";

export default function TopHeader({
  query,
  onQueryChange,
  onMenuClick,
  menuButtonRef,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onMenuClick: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="flex items-center gap-4 px-4 py-4 md:px-6">
        <button
          type="button"
          ref={menuButtonRef}
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-navy lg:hidden"
        >
          <IconMenu size={20} />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-xl font-bold text-navy">
            Overview
          </h1>
          <p className="text-[13px] text-muted">Tuesday 8 December 2026</p>
        </div>

        <div className="relative hidden shrink-0 md:block">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconSearch size={16} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search firms, deals, posts…"
            aria-label="Search firms, deals, posts"
            className="h-10 w-[320px] rounded-lg border border-border bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-cyan-dark focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setSearchOpen((open) => !open)}
          aria-label={searchOpen ? "Close search" : "Open search"}
          aria-expanded={searchOpen}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-navy md:hidden"
        >
          {searchOpen ? <IconClose size={20} /> : <IconSearch size={20} />}
        </button>

        <div className="flex shrink-0 items-center gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan text-[13px] font-bold text-white"
          >
            OC
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold leading-tight text-navy">
              Obi Chinonso
            </p>
            <p className="text-xs leading-tight text-muted">Founder</p>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="px-4 pb-3 md:hidden">
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
              <IconSearch size={16} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search firms, deals, posts…"
              aria-label="Search firms, deals, posts"
              autoFocus
              className="h-11 w-full rounded-lg border border-border bg-bg pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-cyan-dark focus:outline-none"
            />
          </div>
        </div>
      )}
    </header>
  );
}
