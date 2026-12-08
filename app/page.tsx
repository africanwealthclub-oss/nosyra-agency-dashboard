import ActionCard from "@/components/ActionCard";
import { EmailsChart, HillsPhasesChart } from "@/components/Charts";
import HillsDealCard from "@/components/HillsDealCard";
import LinkCard from "@/components/LinkCard";
import MusePanel from "@/components/MusePanel";
import SectionHeader from "@/components/SectionHeader";
import StatCard from "@/components/StatCard";
import { KPIS, LINK_CARDS, TODAY_CARDS } from "@/lib/data";

/** Overview (§15.1): Today, KPI strip, charts, Hills deal, Muse feed, link cards. */
export default function OverviewPage() {
  return (
    <>
      <section aria-labelledby="today-title" className="flex flex-col gap-4">
        <SectionHeader id="today-title" eyebrow="Today · Tuesday 8 December 2026" title="Today" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TODAY_CARDS.map((card) => (
            <ActionCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section aria-labelledby="outreach-title" className="flex flex-col gap-4">
        <SectionHeader id="outreach-title" eyebrow="Pipeline · Email outreach" title="Outreach pipeline" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {KPIS.map((kpi) => (
            <StatCard key={kpi.label} {...kpi} />
          ))}
        </div>
      </section>

      <section aria-labelledby="charts-title" className="flex flex-col gap-4">
        <SectionHeader id="charts-title" eyebrow="Performance · 1–7 Dec 2026" title="Charts" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <EmailsChart />
          <HillsPhasesChart />
        </div>
      </section>

      <section aria-labelledby="hills-title" className="flex flex-col gap-4">
        <SectionHeader id="hills-title" eyebrow="Big deal · Hills Digital Institute, Ghana" title="Hills deal" />
        <HillsDealCard />
      </section>

      <section aria-labelledby="activity-title" className="flex flex-col gap-4">
        <SectionHeader id="activity-title" eyebrow="Activity · What Muse runs" title="What Muse runs" />
        <MusePanel />
      </section>

      <section aria-labelledby="screens-title" className="flex flex-col gap-4">
        <SectionHeader id="screens-title" eyebrow="Go to · Screens" title="Go to a screen" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {LINK_CARDS.map((card) => (
            <LinkCard key={card.title} {...card} />
          ))}
        </div>
      </section>
    </>
  );
}
