import React from "react";
import PageShell from "@/components/PageShell";
import Testimonials from "@/components/sections/testimonials";
import FinalCTA from "@/components/sections/final-cta";

export default function ContactPage() {
  return (
    <PageShell>
      <Testimonials />
      <FinalCTA />
    </PageShell>
  );
}
