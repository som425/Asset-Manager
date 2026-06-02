import React, { useEffect } from "react";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";

export default function PageShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
    </div>
  );
}
