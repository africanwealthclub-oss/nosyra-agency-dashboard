"use client";

import { useState } from "react";
import Modal, { ModalPrimaryButton, ModalSecondaryButton } from "./Modal";
import type { FollowUpRow } from "./FollowUpTable";
import type { Channel, Client, DetailField } from "@/lib/data";

/** Stacked label/value fields (§15.4) — real data fields only, no invented fields. */
function DetailFields({ fields }: { fields: DetailField[] }) {
  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => (
        <div key={field.label} className="flex flex-col gap-0.5">
          <p className="text-xs font-semibold text-muted">{field.label}</p>
          {field.href ? (
            <a
              href={field.href}
              target="_blank"
              rel="noreferrer"
              className="break-all text-sm text-cyan-dark"
            >
              {field.value}
            </a>
          ) : (
            <p
              className={`text-sm ${
                field.strong ? "font-bold text-navy" : "text-ink"
              }`}
            >
              {field.value}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function CloseFooter({ onClose }: { onClose: () => void }) {
  return <ModalSecondaryButton onClick={onClose}>Close</ModalSecondaryButton>;
}

/** ClientDetail — triggered by a client card on the Clients screen (§15.4). */
export function ClientDetailModal({
  client,
  onClose,
}: {
  client: Client;
  onClose: () => void;
}) {
  return (
    <Modal title={client.name} onClose={onClose} footer={<CloseFooter onClose={onClose} />}>
      <DetailFields fields={client.fields} />
    </Modal>
  );
}

/** ProspectDetail — triggered by a deal card in the Proposal column (§15.4). */
export function ProspectDetailModal({
  deal,
  onClose,
}: {
  deal: Client;
  onClose: () => void;
}) {
  return (
    <Modal title={deal.name} onClose={onClose} footer={<CloseFooter onClose={onClose} />}>
      <DetailFields fields={deal.fields} />
    </Modal>
  );
}

function followUpTitle(row: FollowUpRow): string {
  return row.cohort === "—" ? row.touch : `${row.touch} · ${row.cohort}`;
}

/** FollowUpDetail — triggered by a row on the Follow-ups screen (§15.4). */
export function FollowUpDetailModal({
  row,
  onClose,
  onAddNote,
  onConfirmSend,
}: {
  row: FollowUpRow;
  onClose: () => void;
  onAddNote: () => void;
  onConfirmSend: () => void;
}) {
  return (
    <Modal
      title={followUpTitle(row)}
      onClose={onClose}
      footer={
        <>
          <ModalSecondaryButton onClick={onAddNote}>Add note</ModalSecondaryButton>
          <ModalPrimaryButton onClick={onConfirmSend}>Confirm send</ModalPrimaryButton>
        </>
      }
    >
      <DetailFields
        fields={[
          { label: "Date", value: row.date },
          { label: "Touch", value: row.touch },
          { label: "Cohort", value: row.cohort },
          { label: "Firms", value: row.firms },
          {
            label: "Approvals",
            value: "Batches of 8 only — never one-by-one cards",
          },
          { label: "Status", value: row.status },
        ]}
      />
    </Modal>
  );
}

/**
 * ConfirmAction — every destructive/sending action goes through this step
 * (§15.4). There is no backend: confirming closes the dialog; batches are
 * prepared for approval in the main chat and never send on their own.
 */
export function ConfirmActionModal({
  row,
  onClose,
  onConfirm,
}: {
  row: FollowUpRow;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const isTouch = row.touch.startsWith("Touch");
  const title = isTouch ? `Send ${row.touch} batch?` : `Send ${row.touch}?`;
  const summary =
    row.cohort === "—"
      ? `${row.touch}.`
      : row.firms === "—"
        ? `${row.touch} · ${row.cohort}.`
        : `${row.touch} · ${row.cohort} — ${row.firms}.`;
  return (
    <Modal
      title={title}
      onClose={onClose}
      footer={
        <>
          <ModalSecondaryButton onClick={onClose}>Cancel</ModalSecondaryButton>
          <ModalPrimaryButton onClick={onConfirm}>Confirm send</ModalPrimaryButton>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-ink">{summary}</p>
        <p className="text-sm leading-[150%] text-muted">
          Approvals in batches of 8 only. Batches are prepared for approval in the
          main chat; they never send on their own.
        </p>
      </div>
    </Modal>
  );
}

/** AddEditForm — add a follow-up note (§15.4). Visual only: no backend store. */
export function AddEditFormModal({
  row,
  onClose,
  onSave,
}: {
  row: FollowUpRow;
  onClose: () => void;
  onSave: () => void;
}) {
  const [note, setNote] = useState("");
  return (
    <Modal
      title="Add a follow-up note"
      onClose={onClose}
      footer={
        <>
          <ModalSecondaryButton onClick={onClose}>Cancel</ModalSecondaryButton>
          <ModalPrimaryButton type="submit" form="add-note-form">
            Save note
          </ModalPrimaryButton>
        </>
      }
    >
      <form
        id="add-note-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSave();
        }}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-0.5">
            <p className="text-xs font-semibold text-muted">For</p>
            <p className="text-sm text-ink">{followUpTitle(row)}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="follow-up-note" className="text-xs font-semibold text-muted">
              Note
            </label>
            <textarea
              id="follow-up-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Write the note…"
              rows={4}
              className="w-full resize-y rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-cyan-dark focus:outline-none"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
}

/** ChannelDetail — triggered by a channel card on the Content screen (§15.4). */
export function ChannelDetailModal({
  channel,
  onClose,
}: {
  channel: Channel;
  onClose: () => void;
}) {
  return (
    <Modal
      title={channel.modalTitle}
      onClose={onClose}
      footer={<CloseFooter onClose={onClose} />}
    >
      <DetailFields fields={channel.fields} />
    </Modal>
  );
}
