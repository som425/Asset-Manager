import React from 'react';
import { motion } from 'framer-motion';

const TIMELINE = [
  { year: "Origin", title: "Human Baseline", desc: "Organic computation and manual processing methods." },
  { year: "2010s", title: "AI Assistance", desc: "Narrow artificial intelligence supporting specific computational tasks." },
  { year: "2020s", title: "Neural Integration", desc: "First generation direct brain-machine interfaces and deep learning." },
  { year: "2030s", title: "Cybernetic Intelligence", desc: "Seamless merging of synthetic and organic processing centers." },
  { year: "2040+", title: "Post-Human Future", desc: "Unbounded consciousness operating across distributed quantum networks." }
];

export default function Timeline() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      id="timeline" 
      className="py-24 bg-background relative"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-wide">
            Evolution <span className="text-primary text-glow-cyan">Protocol</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Connector Line */}
          <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-border" />
          
          {/* Glowing Animated Line */}
          <motion.div 
            className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 w-1 bg-gradient-to-b from-primary via-secondary to-transparent shadow-[0_0_15px_#00F5FF]"
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "linear" }}
          />

          <div className="space-y-12">
            {TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Node Marker */}
                  <div className="absolute left-[13px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 shadow-[0_0_10px_#00F5FF]" />
                  
                  {/* Glowing pulse behind node */}
                  <motion.div 
                    className="absolute left-[13px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary z-0 blur-sm"
                    initial={{ scale: 1, opacity: 0 }}
                    whileInView={{ scale: 3, opacity: 0.5 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.4 }}
                  />

                  {/* Content Box */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
                    className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}
                  >
                    <div className="p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors">
                      <span className="text-sm font-mono text-secondary tracking-widest">{item.year}</span>
                      <h3 className="text-xl font-heading font-bold text-white mt-1 mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground font-sans">{item.desc}</p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
