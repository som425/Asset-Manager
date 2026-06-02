import { useEffect, useState } from "react";
import LoadingScreen from "@/components/sections/loading-screen";
import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import HeroFloaters from "@/components/sections/hero-floaters";
import About from "@/components/sections/about";
import Features from "@/components/sections/features";
import Innovation from "@/components/sections/innovation";
import Dashboard from "@/components/sections/dashboard";
import Timeline from "@/components/sections/timeline";
import Statistics from "@/components/sections/statistics";
import Testimonials from "@/components/sections/testimonials";
import FinalCTA from "@/components/sections/final-cta";
import Footer from "@/components/sections/footer";

export default function LandingPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add dark class to html to ensure tailwind dark mode applies correctly
    document.documentElement.classList.add('dark');
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      <Navbar />
      <main>
        <div className="relative">
          <HeroFloaters />
          <Hero />
        </div>
        <About />
        <Features />
        <Innovation />
        <Dashboard />
        <Timeline />
        <Statistics />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}