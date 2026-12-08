export default function ProspectRow({
  name,
  note,
  status,
}: {
  name: string;
  note: string;
  status: string;
}) {
  return (
    <div className="flex items-center gap-4 py-3.5">
      <div className="flex flex-1 flex-col gap-0.5">
        <p className="text-[15px] font-semibold text-navy">{name}</p>
        <p className="text-[13px] text-muted">{note}</p>
      </div>
      <p className="shrink-0 text-[13px] font-semibold text-cyan-dark">{status}</p>
    </div>
  );
}
