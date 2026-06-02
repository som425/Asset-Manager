import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { value: 100, suffix: 'K+', label: 'Neural Connections' },
  { value: 250, suffix: '+', label: 'AI Modules' },
  { value: 99, suffix: '.9%', label: 'System Efficiency' },
  { value: 24, suffix: '/7', label: 'Quantum Processing' },
];

function Counter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const stepTime = Math.abs(Math.floor(duration / end));
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [end, isInView]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function Statistics() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-20 relative bg-background border-y border-primary/20 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-cyber opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
          {STATS.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
              className="text-center px-4"
            >
              <div className="text-3xl md:text-5xl font-heading font-bold text-white text-glow-cyan mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-sm font-mono text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
