export default function SectionHeader({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-semibold tracking-[0.02em] text-cyan-dark">{eyebrow}</p>
      <h2 id={id} className="font-display text-xl font-bold text-navy">{title}</h2>
    </div>
  );
}
