import React from "react";
import PageShell from "@/components/PageShell";
import Timeline from "@/components/sections/timeline";
import Statistics from "@/components/sections/statistics";

export default function EvolutionPage() {
  return (
    <PageShell>
      <Timeline />
      <Statistics />
    </PageShell>
  );
}
