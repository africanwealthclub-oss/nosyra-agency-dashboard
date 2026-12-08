export default function SectionCard({
  children,
  pad = "p-6",
}: {
  children: React.ReactNode;
  pad?: "p-6" | "px-6 py-2";
}) {
  return (
    <div className={`rounded-card border border-border bg-surface shadow-card ${pad}`}>
      {children}
    </div>
  );
}
