import type { Metadata } from "next";
import "./globals.css";
import DashboardShell from "@/components/DashboardShell";

export const metadata: Metadata = {
  description:
    "Daily command view for Nosyra Digital — Hills deal, outreach pipeline, content channels, money and warm prospects. Figures as of Tuesday 8 December 2026.",
  title: "Nosyra Agency Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DashboardShell>{children}</DashboardShell>
      </body>
    </html>
  );
}
