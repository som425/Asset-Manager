import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Rocket, Bot, Cpu, Shield, Zap } from 'lucide-react';

const DOMAINS = [
  {
    title: 'AI Systems',
    desc: 'Autonomous decision frameworks and large-scale generative models reshaping intelligence.',
    icon: Brain,
    color: '#00F5FF',
    shadow: 'rgba(0,245,255,0.4)',
    img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g1" cx="50%25" cy="50%25" r="50%25"><stop offset="0%25" stop-color="%2300F5FF" stop-opacity="0.3"/><stop offset="100%25" stop-color="%2300F5FF" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(%23g1)"/><circle cx="100" cy="100" r="40" fill="none" stroke="%2300F5FF" stroke-width="1" opacity="0.4"/><circle cx="100" cy="100" r="60" fill="none" stroke="%2300F5FF" stroke-width="0.5" stroke-dasharray="4 4" opacity="0.3"/></svg>',
  },
  {
    title: 'Space Tech',
    desc: 'Orbital mechanics, propulsion systems, and extraterrestrial engineering breakthroughs.',
    icon: Rocket,
    color: '#8A2BE2',
    shadow: 'rgba(138,43,226,0.4)',
    img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g2" cx="50%25" cy="50%25" r="50%25"><stop offset="0%25" stop-color="%238A2BE2" stop-opacity="0.3"/><stop offset="100%25" stop-color="%238A2BE2" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(%23g2)"/><ellipse cx="100" cy="100" rx="80" ry="20" fill="none" stroke="%238A2BE2" stroke-width="1" opacity="0.4"/><circle cx="100" cy="100" r="15" fill="%238A2BE2" opacity="0.3"/></svg>',
  },
  {
    title: 'Robotics',
    desc: 'Kinematics, dynamic control, and autonomous mechanical systems for the physical world.',
    icon: Bot,
    color: '#00F5FF',
    shadow: 'rgba(0,245,255,0.4)',
    img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g3" cx="50%25" cy="50%25" r="50%25"><stop offset="0%25" stop-color="%2300F5FF" stop-opacity="0.3"/><stop offset="100%25" stop-color="%2300F5FF" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(%23g3)"/><rect x="60" y="60" width="80" height="80" fill="none" stroke="%2300F5FF" stroke-width="1" opacity="0.3"/><rect x="75" y="75" width="50" height="50" fill="none" stroke="%2300F5FF" stroke-width="0.5" opacity="0.2"/></svg>',
  },
  {
    title: 'Brain-Machine Interfaces',
    desc: 'Direct neural link protocols, EEG hardware, and consciousness-level data transfer.',
    icon: Zap,
    color: '#FF004C',
    shadow: 'rgba(255,0,76,0.4)',
    img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g4" cx="50%25" cy="50%25" r="50%25"><stop offset="0%25" stop-color="%23FF004C" stop-opacity="0.3"/><stop offset="100%25" stop-color="%23FF004C" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(%23g4)"/><path d="M60 100 Q80 60 100 100 Q120 140 140 100" fill="none" stroke="%23FF004C" stroke-width="2" opacity="0.5"/></svg>',
  },
  {
    title: 'Cyber Defense',
    desc: 'Cryptographic shielding, network resilience, and zero-trust architectures at scale.',
    icon: Shield,
    color: '#8A2BE2',
    shadow: 'rgba(138,43,226,0.4)',
    img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g5" cx="50%25" cy="50%25" r="50%25"><stop offset="0%25" stop-color="%238A2BE2" stop-opacity="0.3"/><stop offset="100%25" stop-color="%238A2BE2" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(%23g5)"/><polygon points="100,30 160,65 160,135 100,170 40,135 40,65" fill="none" stroke="%238A2BE2" stroke-width="1" opacity="0.4"/></svg>',
  },
  {
    title: 'Smart Automation',
    desc: 'IoT integration, industrial process optimization, and AI-driven workflow intelligence.',
    icon: Cpu,
    color: '#00F5FF',
    shadow: 'rgba(0,245,255,0.4)',
    img: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g6" cx="50%25" cy="50%25" r="50%25"><stop offset="0%25" stop-color="%2300F5FF" stop-opacity="0.3"/><stop offset="100%25" stop-color="%2300F5FF" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(%23g6)"/><circle cx="100" cy="100" r="30" fill="none" stroke="%2300F5FF" stroke-width="1" opacity="0.4"/><line x1="100" y1="20" x2="100" y2="180" stroke="%2300F5FF" stroke-width="0.5" opacity="0.2"/><line x1="20" y1="100" x2="180" y2="100" stroke="%2300F5FF" stroke-width="0.5" opacity="0.2"/></svg>',
  },
];

/* Floating geometric shapes in the background */
const FLOATERS = [
  { size: 60, x: '8%', y: '15%', shape: 'diamond', color: '#00F5FF', delay: 0, duration: 7 },
  { size: 40, x: '88%', y: '10%', shape: 'circle', color: '#8A2BE2', delay: 1.5, duration: 9 },
  { size: 80, x: '92%', y: '55%', shape: 'hex', color: '#00F5FF', delay: 0.8, duration: 11 },
  { size: 30, x: '5%', y: '70%', shape: 'triangle', color: '#FF004C', delay: 2, duration: 8 },
  { size: 50, x: '50%', y: '5%', shape: 'ring', color: '#8A2BE2', delay: 0.3, duration: 12 },
  { size: 35, x: '75%', y: '85%', shape: 'diamond', color: '#00F5FF', delay: 1, duration: 10 },
  { size: 25, x: '20%', y: '90%', shape: 'circle', color: '#FF004C', delay: 2.5, duration: 6 },
  { size: 45, x: '60%', y: '75%', shape: 'ring', color: '#00F5FF', delay: 0.6, duration: 13 },
];

function FloaterShape({ floater }: { floater: typeof FLOATERS[0] }) {
  const { size, x, y, shape, color, delay, duration } = floater;
  const s = size;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y, width: s, height: s }}
      animate={{ y: [0, -18, 0], rotate: [0, shape === 'ring' ? 360 : 15, 0], opacity: [0.12, 0.3, 0.12] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {shape === 'diamond' && (
        <svg viewBox="0 0 40 40" width={s} height={s}>
          <polygon points="20,2 38,20 20,38 2,20" fill="none" stroke={color} strokeWidth="1.5" />
          <polygon points="20,8 32,20 20,32 8,20" fill={color} fillOpacity="0.06" stroke={color} strokeWidth="0.5" />
        </svg>
      )}
      {shape === 'circle' && (
        <svg viewBox="0 0 40 40" width={s} height={s}>
          <circle cx="20" cy="20" r="16" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="20" cy="20" r="8" fill={color} fillOpacity="0.08" />
        </svg>
      )}
      {shape === 'hex' && (
        <svg viewBox="0 0 40 40" width={s} height={s}>
          <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="none" stroke={color} strokeWidth="1.5" />
          <polygon points="20,9 29,14 29,26 20,31 11,26 11,14" fill={color} fillOpacity="0.06" />
        </svg>
      )}
      {shape === 'triangle' && (
        <svg viewBox="0 0 40 40" width={s} height={s}>
          <polygon points="20,2 38,36 2,36" fill="none" stroke={color} strokeWidth="1.5" />
          <polygon points="20,10 30,30 10,30" fill={color} fillOpacity="0.06" />
        </svg>
      )}
      {shape === 'ring' && (
        <svg viewBox="0 0 40 40" width={s} height={s}>
          <circle cx="20" cy="20" r="16" fill="none" stroke={color} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="20" cy="20" r="10" fill="none" stroke={color} strokeWidth="1.5" />
        </svg>
      )}
    </motion.div>
  );
}

export default function Innovation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="innovation" className="py-24 relative overflow-hidden bg-background" ref={ref}>

      {/* Floating background shapes */}
      {FLOATERS.map((f, i) => <FloaterShape key={i} floater={f} />)}

      {/* Subtle animated gradient blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)', filter: 'blur(40px)' }}
        animate={{ scale: [1, 1.3, 1], x: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(138,43,226,0.05) 0%, transparent 70%)', filter: 'blur(40px)' }}
        animate={{ scale: [1.2, 1, 1.2], x: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-primary tracking-[0.3em] uppercase mb-3">// SECTOR OVERVIEW</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-wide">
              Innovation{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">
                Showcase
              </span>
            </h2>
            <p className="mt-4 text-muted-foreground font-sans text-lg">
              Explore the bleeding edge of technological development. Six primary vectors of research, execution, and transformation.
            </p>
          </div>
          <a
            href="https://techfest.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 border border-primary/50 text-primary font-mono text-sm hover:bg-primary hover:text-primary-foreground transition-colors uppercase tracking-widest whitespace-nowrap"
          >
            View All Sectors
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {DOMAINS.map((domain, i) => {
            const IconComponent = domain.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative aspect-square bg-card/80 border border-border overflow-hidden hover:border-primary/50 transition-all duration-500"
                style={{ '--glow': domain.shadow } as React.CSSProperties}
              >
                {/* Background radial image */}
                <div
                  className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                  style={{ backgroundImage: `url("${domain.img}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />

                {/* Scanline hover overlay */}
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                <div className="absolute inset-0 bg-cyber-scanline opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

                {/* Corner bracket top-left */}
                <div className="absolute top-3 left-3 w-5 h-5 border-l border-t opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ borderColor: domain.color }} />
                {/* Corner bracket bottom-right */}
                <div className="absolute bottom-3 right-3 w-5 h-5 border-r border-b opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ borderColor: domain.color }} />

                {/* Floating icon in center-top area */}
                <motion.div
                  className="absolute top-8 right-8"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div
                    className="w-14 h-14 rounded-sm flex items-center justify-center border opacity-30 group-hover:opacity-80 transition-all duration-500"
                    style={{ borderColor: domain.color, background: `${domain.color}10` }}
                  >
                    <IconComponent size={26} style={{ color: domain.color }} />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 relative z-10">
                  <div className="text-4xl font-heading text-border group-hover:text-primary/20 transition-colors mb-4 font-bold opacity-30">
                    0{i + 1}
                  </div>
                  <h3
                    className="text-2xl font-heading font-bold text-white mb-2 transition-all duration-300"
                    style={{ textShadow: `0 0 0px ${domain.color}` }}
                  >
                    <span className="group-hover:text-glow-cyan transition-all duration-300">{domain.title}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    {domain.desc}
                  </p>
                </div>

                {/* Top glowing bar */}
                <div
                  className="absolute top-0 left-0 w-full h-0.5 scale-x-0 group-hover:scale-x-100 transform origin-left transition-transform duration-500"
                  style={{ background: domain.color, boxShadow: `0 0 10px ${domain.color}` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes floatUp {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}} />
    </section>
  );
}
