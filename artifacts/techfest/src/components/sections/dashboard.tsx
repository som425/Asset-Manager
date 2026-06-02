import React from 'react';
import { motion } from 'framer-motion';

const METRICS = [
  { label: 'Neural Sync', value: 94, color: 'primary' },
  { label: 'Power Core', value: 87, color: 'secondary' },
  { label: 'Energy Analysis', value: 76, color: 'primary' },
  { label: 'System Stability', value: 99, color: 'primary' },
  { label: 'Threat Scanner', value: 12, color: 'accent' },
  { label: 'AI Processing', value: 91, color: 'secondary' },
];

export default function Dashboard() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      id="dashboard" 
      className="py-24 bg-card/20 relative"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* HUD Container */}
        <div className="relative border border-primary/30 bg-background/50 backdrop-blur-sm p-8 md:p-12">
          
          {/* HUD Brackets */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary" />

          {/* Header */}
          <div className="flex justify-between items-center mb-12 border-b border-border pb-4">
            <h2 className="text-2xl font-heading font-bold text-white tracking-widest uppercase">
              System Interface
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-primary animate-pulse">LIVE DATA</span>
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_#00F5FF] animate-pulse" />
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {METRICS.map((metric, idx) => {
              const isAccent = metric.color === 'accent';
              const colorClass = isAccent ? 'bg-accent shadow-[0_0_10px_#FF004C]' : 
                                metric.color === 'secondary' ? 'bg-secondary shadow-[0_0_10px_#8A2BE2]' : 
                                'bg-primary shadow-[0_0_10px_#00F5FF]';
              const textClass = isAccent ? 'text-accent' : 
                                metric.color === 'secondary' ? 'text-secondary' : 
                                'text-primary';

              return (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between font-mono text-sm uppercase tracking-wider">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <span className={`${textClass} font-bold`}>{metric.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted overflow-hidden relative">
                    {/* Animated Progress Bar */}
                    <motion.div 
                      className={`absolute top-0 left-0 h-full ${colorClass}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.value}%` }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    {/* Grid overlay on progress bar */}
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_90%,rgba(0,0,0,0.5)_100%)] bg-[length:10px_100%]" />
                  </div>
                  {isAccent && metric.value > 10 && (
                     <div className="text-[10px] text-accent animate-pulse font-mono mt-1">WARNING: MINOR ANOMALIES DETECTED</div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </motion.section>
  );
}
