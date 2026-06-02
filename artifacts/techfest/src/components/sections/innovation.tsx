import React from 'react';
import { motion } from 'framer-motion';

const DOMAINS = [
  { title: "AI Systems", desc: "Autonomous decision frameworks and generative models." },
  { title: "Space Tech", desc: "Orbital mechanics and extraterrestrial engineering." },
  { title: "Robotics", desc: "Kinematics, dynamics, and control of mechanical systems." },
  { title: "Brain-Machine Interfaces", desc: "Direct neural link protocols and hardware." },
  { title: "Cyber Defense", desc: "Cryptographic shielding and network resilience." },
  { title: "Smart Automation", desc: "IoT integration and industrial process optimization." }
];

export default function Innovation() {
  return (
    <section id="innovation" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-wide">
              Innovation <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Showcase</span>
            </h2>
            <p className="mt-4 text-muted-foreground font-sans text-lg">
              Explore the bleeding edge of technological development. These sectors represent our primary vectors of research and execution.
            </p>
          </div>
          <button className="px-6 py-2 border border-primary/50 text-primary font-mono text-sm hover:bg-primary hover:text-primary-foreground transition-colors uppercase tracking-widest whitespace-nowrap">
            View All Sectors
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {DOMAINS.map((domain, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-square bg-card/80 border border-border p-8 flex flex-col justify-end overflow-hidden hover:bg-card"
            >
              {/* Scanline hover effect */}
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              <div className="absolute inset-0 bg-cyber-scanline opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="text-4xl font-heading text-border group-hover:text-primary/20 transition-colors mb-4 font-bold opacity-30">
                  0{i + 1}
                </div>
                <h3 className="text-2xl font-heading font-bold text-white group-hover:text-glow-cyan transition-all mb-2">
                  {domain.title}
                </h3>
                <p className="text-sm text-muted-foreground font-sans opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {domain.desc}
                </p>
              </div>

              {/* Decorative border active state */}
              <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transform origin-left transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
