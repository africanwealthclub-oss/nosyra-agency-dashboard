import SectionCard from "./SectionCard";

export default function MoneyCard() {
  return (
    <SectionCard>
      {/* Two-column at tablet/desktop (§15.5), stacked on phone. */}
      <div className="flex flex-col md:flex-row md:items-stretch md:gap-6">
        <div className="flex flex-1 flex-col justify-center">
          <p className="text-[13px] font-semibold text-muted">
            After the Hills first payment lands
          </p>
          <p className="mt-2 font-display text-lg font-bold text-navy">
            UK-used ThinkPad T14 Gen 2
          </p>
          <p className="mt-1 font-display text-[30px] font-bold leading-none tabular-nums text-navy">
            ₦420,000
          </p>
          <p className="mt-2 text-[13px] text-muted">Jiji, Ikeja</p>
        </div>
        <div aria-hidden="true" className="my-5 h-px bg-border md:my-0 md:w-px md:shrink-0" />
        <div className="flex flex-col justify-center md:w-[300px] md:shrink-0">
          <p className="text-[13px] font-semibold text-muted">
            Left in hand after the laptop
          </p>
          <p className="mt-2 font-display text-[30px] font-bold leading-none tabular-nums text-navy">
            About ₦460,000
          </p>
          <p className="mt-2 text-[13px] text-muted">
            UK-used only · never Jumia · never new.
          </p>
        </div>
      </div>
    </SectionCard>
  );
}
