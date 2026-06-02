import React from 'react';
import { motion } from 'framer-motion';

const QUOTES = [
  {
    quote: "The interface paradigm shifts demonstrated here redefine human-computer interaction protocols. It's not just an event; it's a look into our immediate evolutionary future.",
    name: "Dr. A. Sharma",
    role: "Lead Researcher, Neural Labs",
    initials: "AS"
  },
  {
    quote: "Quantum processing thresholds achieved during the hackathons were previously considered theoretical. The talent density here is anomalous and highly promising.",
    name: "K. R. Verma",
    role: "Director, Quantum Systems",
    initials: "KV"
  },
  {
    quote: "I've analyzed global tech convergences, and this matrix of robotics, AI, and cybernetics is unparalleled. The system architecture is flawless.",
    name: "Prof. S. Iyer",
    role: "Head of Cybernetics",
    initials: "SI"
  }
];

export default function Testimonials() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 bg-card/10 relative"
    >
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-secondary tracking-[0.3em] uppercase mb-2">Subjective Analysis</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold uppercase text-white tracking-wide">
            Future Labs <span className="text-primary">Logs</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {QUOTES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
              className="p-8 bg-background/50 backdrop-blur-md border border-primary/20 rounded-sm relative group hover:border-primary/60 transition-colors"
            >
              {/* Cyan corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-primary/30 to-transparent" />
              
              <p className="text-muted-foreground font-sans italic mb-6 leading-relaxed relative z-10">
                "{item.quote}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-border pt-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 border border-secondary flex items-center justify-center text-secondary font-heading font-bold shadow-[0_0_15px_rgba(138,43,226,0.3)]">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-white font-heading font-semibold tracking-wider">{item.name}</h4>
                  <p className="text-xs font-mono text-primary uppercase">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
