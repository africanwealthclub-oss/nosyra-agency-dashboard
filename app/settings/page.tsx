import SectionHeader from "@/components/SectionHeader";
import SettingsCard from "@/components/SettingsCard";
import { GitHubPanel, VercelPanel } from "@/components/ToolsPanels";

/** Settings (§15.1): workspace settings + connected tools with token wiring. */
export default function SettingsPage() {
  return (
    <>
      <section aria-labelledby="settings-title" className="flex flex-col gap-4">
        <SectionHeader id="settings-title" eyebrow="Workspace" title="Workspace settings" />
        <SettingsCard />
      </section>

      <section aria-labelledby="tools-title" className="flex flex-col gap-4">
        <SectionHeader id="tools-title" eyebrow="Tools · GitHub & Vercel" title="Connected tools" />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
          <GitHubPanel />
          <VercelPanel />
        </div>
      </section>
    </>
  );
}
