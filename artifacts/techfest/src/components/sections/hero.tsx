import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-cyber opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-scanline opacity-10 pointer-events-none" />
      
      {/* Radial Gradient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-secondary/10 border border-secondary/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-xs font-mono text-secondary uppercase tracking-widest text-glow-purple">System Online // v20.77</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold uppercase leading-none tracking-tight">
              Awaken <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-glitch text-glow-cyan inline-block mt-2">
                The Future
              </span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-muted-foreground font-sans max-w-xl">
              Enter India's largest science and technology festival. A nexus of AI, robotics, and cybernetic innovation where human potential merges with machine intelligence.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <button className="group relative px-8 py-4 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-widest overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative flex items-center gap-2">
                Enter System <ChevronRight size={18} />
              </span>
              <div className="absolute inset-0 shadow-[0_0_30px_rgba(0,245,255,0.6)] pointer-events-none" />
            </button>
            
            <button className="px-8 py-4 border border-secondary text-secondary font-heading font-bold uppercase tracking-widest hover:bg-secondary/10 hover:shadow-[0_0_20px_rgba(138,43,226,0.4)] transition-all duration-300">
              Explore Tech
            </button>
          </motion.div>
        </div>

        {/* Right Visual - Abstract Cyber Geometric */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative h-[400px] lg:h-[600px] flex items-center justify-center"
        >
          {/* Rotating Rings */}
          <div className="absolute w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] rounded-full border border-primary/30 border-dashed animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-[250px] h-[250px] lg:w-[380px] lg:h-[380px] rounded-full border-2 border-secondary/20 border-t-secondary animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] rounded-full border border-primary/40 border-b-primary animate-[spin_10s_linear_infinite]" />
          
          {/* Core Shape */}
          <div className="relative w-32 h-32 lg:w-48 lg:h-48 bg-background border border-primary rotate-45 flex items-center justify-center shadow-[0_0_50px_rgba(0,245,255,0.3)]">
            <div className="w-16 h-16 lg:w-24 lg:h-24 bg-secondary/20 border border-secondary flex items-center justify-center shadow-[0_0_30px_rgba(138,43,226,0.5)]">
              <div className="w-8 h-8 lg:w-12 lg:h-12 bg-primary animate-pulse shadow-[0_0_20px_#00F5FF]" />
            </div>
          </div>

          {/* Decorative nodes */}
          <div className="absolute top-10 right-10 flex gap-2">
            <span className="w-2 h-2 bg-primary animate-ping" />
            <span className="w-2 h-2 bg-secondary animate-ping delay-75" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
