import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background bg-grid-cyber bg-cyber-scanline">
      <div className="w-full max-w-md px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-2xl font-heading tracking-widest text-primary text-glow-cyan animate-glitch">
            BOOTING CYBER SYSTEM...
          </h1>
          <p className="mt-2 text-sm font-mono text-muted-foreground">
            INITIALIZING NEURAL NETWORKS // {progress}%
          </p>
        </motion.div>

        <div className="h-2 w-full bg-muted overflow-hidden rounded-sm relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-primary shadow-[0_0_10px_#00F5FF]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "tween", ease: "linear", duration: 0.2 }}
          />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 text-xs font-mono text-muted-foreground opacity-50">
          <div>
            <p className="animate-pulse">SYS.CORE [OK]</p>
            <p className="animate-pulse" style={{ animationDelay: '0.2s' }}>MEM.ALLOC [OK]</p>
          </div>
          <div className="text-right">
            <p className="animate-pulse" style={{ animationDelay: '0.4s' }}>NET.UPLINK [OK]</p>
            <p className="animate-pulse" style={{ animationDelay: '0.6s' }}>AI.SYNC [PENDING]</p>
          </div>
        </div>
      </div>
    </div>
  );
}
