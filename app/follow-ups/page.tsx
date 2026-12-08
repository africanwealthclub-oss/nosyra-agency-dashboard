"use client";

import { useState } from "react";
import FollowUpTable, { type FollowUpRow } from "@/components/FollowUpTable";
import SectionHeader from "@/components/SectionHeader";
import {
  AddEditFormModal,
  ConfirmActionModal,
  FollowUpDetailModal,
} from "@/components/modals";

type ActiveModal =
  | { kind: "detail"; row: FollowUpRow }
  | { kind: "confirm"; row: FollowUpRow }
  | { kind: "note"; row: FollowUpRow };

/** Follow-ups (§15.1): follow-up table + batch-of-8 rule bar. */
export default function FollowUpsPage() {
  const [modal, setModal] = useState<ActiveModal | null>(null);

  return (
    <>
      <section aria-labelledby="followups-title" className="flex flex-col gap-4">
        <SectionHeader id="followups-title" eyebrow="Follow-ups · Timeline" title="Follow-ups" />
        <FollowUpTable onSelect={(row) => setModal({ kind: "detail", row })} />
        <p className="rounded-xl bg-amber-soft px-5 py-3.5 text-sm leading-[150%] text-ink">
          Rule: approvals in batches of 8 only — never one-by-one cards. Follow-up batches are
          prepared for approval in the main chat; they never send on their own.
        </p>
        <p className="text-[13px] text-muted">
          Tap a row to view its detail — opens as a popup, not a new page.
        </p>
      </section>

      {modal?.kind === "detail" && (
        <FollowUpDetailModal
          row={modal.row}
          onClose={() => setModal(null)}
          onAddNote={() => setModal({ kind: "note", row: modal.row })}
          onConfirmSend={() => setModal({ kind: "confirm", row: modal.row })}
        />
      )}
      {modal?.kind === "confirm" && (
        <ConfirmActionModal
          row={modal.row}
          onClose={() => setModal(null)}
          onConfirm={() => setModal(null)}
        />
      )}
      {modal?.kind === "note" && (
        <AddEditFormModal
          row={modal.row}
          onClose={() => setModal(null)}
          onSave={() => setModal(null)}
        />
      )}
    </>
  );
}
