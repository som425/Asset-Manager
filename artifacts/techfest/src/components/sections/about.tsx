import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, Calendar } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Visual - Abstract Circuit */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[500px] bg-card/50 border border-border rounded-lg overflow-hidden flex items-center justify-center"
        >
          {/* Subtle grid and overlay */}
          <div className="absolute inset-0 bg-grid-cyber opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          
          {/* SVG Neural/Circuit Pattern */}
          <svg width="100%" height="100%" viewBox="0 0 400 400" className="absolute inset-0 opacity-50 stroke-primary">
            <pattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 10 10 L 30 10 L 30 30" fill="none" strokeWidth="1" />
              <circle cx="10" cy="10" r="2" fill="currentColor" />
              <circle cx="30" cy="30" r="2" fill="currentColor" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)" />
          </svg>

          {/* Glowing central core */}
          <div className="relative z-10 w-32 h-32 rounded-full border border-secondary bg-secondary/10 flex items-center justify-center shadow-[0_0_40px_rgba(138,43,226,0.3)]">
            <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary animate-pulse" />
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-wider text-glow-cyan text-primary">
              The Cyber Evolution
            </h2>
            <div className="w-20 h-1 bg-secondary mt-4 shadow-[0_0_10px_#8A2BE2]" />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground font-sans leading-relaxed text-lg"
          >
            IIT Bombay Techfest pushes the boundaries of human-machine fusion. What started as a vision has evolved into a global phenomenon, uniting the brightest minds to engineer tomorrow's reality. We are not just predicting the future; we are building its core architecture.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
            {[
              { icon: Activity, value: "25+ Years", label: "Legacy" },
              { icon: Users, value: "175K+", label: "Footfall" },
              { icon: Calendar, value: "500+", label: "Events" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: "easeOut" }}
                className="p-4 bg-card border border-border rounded-md group hover:border-primary transition-colors relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary group-hover:bg-primary transition-colors" />
                <stat.icon className="w-6 h-6 text-primary mb-3" />
                <h3 className="text-xl font-heading font-bold text-white group-hover:text-glow-cyan">{stat.value}</h3>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
