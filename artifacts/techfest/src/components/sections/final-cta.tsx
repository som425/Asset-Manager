import React from 'react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-32 relative overflow-hidden bg-background flex items-center justify-center text-center"
    >
      {/* Deep glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,245,255,0.1)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-cyber-scanline opacity-20 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold uppercase tracking-tighter mb-6">
            Initiate The Next <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent animate-glitch inline-block mt-2">
              Evolution
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-2xl mx-auto mb-10">
            Join thousands of innovators at Asia's largest science and technology festival. The system is waiting for your input.
          </p>

          <a href="https://techfest.org/" target="_blank" rel="noopener noreferrer" className="relative inline-block px-12 py-5 bg-transparent border-2 border-primary text-primary font-heading font-bold uppercase tracking-widest text-lg group overflow-hidden">
            {/* Glow pulse effect */}
            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            <div className="absolute inset-0 shadow-[0_0_20px_rgba(0,245,255,0)] group-hover:shadow-[0_0_40px_rgba(0,245,255,0.8)] transition-shadow duration-300" />
            
            {/* Scanning line across button */}
            <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-45deg] group-hover:animate-[scan_1.5s_ease-in-out_infinite]" />
            
            <span className="relative z-10 text-glow-cyan">JOIN TECHFEST</span>
          </a>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { left: -100%; }
          100% { left: 200%; }
        }
      `}} />
    </motion.section>
  );
}
