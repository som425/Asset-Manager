import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useMouseParallax } from '@/hooks/use-mouse-parallax';
import { useMemo, useState, useEffect } from 'react';

export default function Hero() {
  const { x: mouseX, y: mouseY } = useMouseParallax();
  const { scrollY } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Parallax mappings
  const headX = useTransform(mouseX, (v) => (isMobile ? 0 : v * 20));
  const headY = useTransform(mouseY, (v) => (isMobile ? 0 : v * 20));
  const eyeX = useTransform(mouseX, (v) => (isMobile ? 0 : v * 30));
  const eyeY = useTransform(mouseY, (v) => (isMobile ? 0 : v * 30));

  // Scroll reactions
  const cyborgRotate = useTransform(scrollY, [0, 500], [0, 8]);
  const cyborgScale = useTransform(scrollY, [0, 500], [0.95, 1.05]);

  // Particles
  const numParticles = isMobile ? 10 : 40;
  const particles = useMemo(() => {
    return Array.from({ length: numParticles }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 2,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 5,
    }));
  }, [numParticles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 perspective-[1000px]">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-cyber opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-scanline opacity-10 pointer-events-none" />
      
      {/* 3D Floor Grid */}
      <div className="absolute bottom-0 left-[-50%] right-[-50%] h-[40vh] bg-grid-cyber opacity-30 origin-bottom transform rotate-x-60 pointer-events-none [mask-image:linear-gradient(to_top,white,transparent)]" style={{ transform: 'rotateX(60deg)' }} />

      {/* Particle Field */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-primary/60 shadow-[0_0_8px_rgba(0,245,255,0.8)]"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, willChange: 'transform' }}
            animate={{ y: [0, -100], opacity: [0, 1, 0] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {/* Animated Scan Beam */}
      <motion.div 
        className="absolute left-0 right-0 h-32 pointer-events-none z-0 mix-blend-overlay"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(0, 245, 255, 0.1) 50%, rgba(0, 245, 255, 0.3) 90%, transparent)' }}
        animate={{ y: ['-100vh', '200vh'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />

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

        {/* Right Visual - Cyberpunk AI SVG */}
        <div className="relative h-[500px] lg:h-[700px] flex items-center justify-center">
          
          {/* Energy Waves */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-[100px] h-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary/40 shadow-[0_0_20px_rgba(0,245,255,0.2)] pointer-events-none"
              animate={{ scale: [1, 6], opacity: [0.8, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 1.3, ease: "easeOut" }}
            />
          ))}

          <motion.div 
            className="relative w-full h-full max-w-lg mx-auto"
            style={{ rotate: cyborgRotate, scale: cyborgScale, willChange: 'transform' }}
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 400 500" className="w-full h-full drop-shadow-[0_0_20px_rgba(0,245,255,0.2)]">
              <defs>
                <linearGradient id="armor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1a1a2e" />
                  <stop offset="50%" stopColor="#0f0f1a" />
                  <stop offset="100%" stopColor="#000000" />
                </linearGradient>
                <linearGradient id="cyan-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(0,245,255,0.8)" />
                  <stop offset="100%" stopColor="rgba(0,245,255,0.2)" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Shoulders & Chest (Static relative to head) */}
              <g id="body">
                <path d="M50 450 L100 350 L300 350 L350 450 Z" fill="url(#armor-grad)" stroke="#8A2BE2" strokeWidth="2" />
                <path d="M120 380 L280 380 L250 450 L150 450 Z" fill="#050505" stroke="#00F5FF" strokeWidth="1" />
                <line x1="160" y1="400" x2="240" y2="400" stroke="#00F5FF" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
                <line x1="150" y1="420" x2="250" y2="420" stroke="#8A2BE2" strokeWidth="2" opacity="0.3" />
                
                {/* Cables */}
                <path d="M100 350 Q80 280 160 250" fill="none" stroke="#333" strokeWidth="8" />
                <path d="M300 350 Q320 280 240 250" fill="none" stroke="#333" strokeWidth="8" />
                <path d="M110 360 Q90 290 165 260" fill="none" stroke="#00F5FF" strokeWidth="2" opacity="0.6" />
                <path d="M290 360 Q310 290 235 260" fill="none" stroke="#8A2BE2" strokeWidth="2" opacity="0.6" />
              </g>

              {/* Head Layer (Mouse Reactive) */}
              <motion.g id="head" style={{ x: headX, y: headY, willChange: 'transform' }}>
                {/* Neck */}
                <path d="M170 350 L230 350 L220 260 L180 260 Z" fill="#111" stroke="#333" strokeWidth="2" />
                
                {/* Helmet Base */}
                <path d="M120 250 Q120 80 200 80 Q280 80 280 250 L250 300 L150 300 Z" fill="url(#armor-grad)" stroke="#00F5FF" strokeWidth="2" />
                
                {/* Helmet Top Plates */}
                <path d="M140 180 Q200 100 260 180 L230 220 L170 220 Z" fill="#080808" stroke="#8A2BE2" strokeWidth="1" />
                <circle cx="200" cy="140" r="10" fill="#00F5FF" filter="url(#glow)" className="animate-pulse" />
                
                {/* Jaw/Mouthpiece */}
                <path d="M160 260 L240 260 L220 300 L180 300 Z" fill="#0a0a0a" stroke="#444" strokeWidth="2" />
                <line x1="175" y1="275" x2="225" y2="275" stroke="#00F5FF" strokeWidth="2" opacity="0.4" />
                <line x1="180" y1="285" x2="220" y2="285" stroke="#00F5FF" strokeWidth="2" opacity="0.4" />

                {/* Ear Modules */}
                <rect x="105" y="200" width="15" height="50" rx="3" fill="#111" stroke="#00F5FF" />
                <rect x="280" y="200" width="15" height="50" rx="3" fill="#111" stroke="#00F5FF" />
              </motion.g>

              {/* Eyes/Visor Layer (Stronger Mouse Reactive) */}
              <motion.g id="visor" style={{ x: eyeX, y: eyeY, willChange: 'transform' }}>
                {/* Visor Glass */}
                <path d="M130 190 Q200 170 270 190 L280 230 Q200 250 120 230 Z" fill="#000" stroke="#00F5FF" strokeWidth="3" filter="url(#glow)" />
                <path d="M130 190 Q200 170 270 190 L280 230 Q200 250 120 230 Z" fill="url(#cyan-glow)" opacity="0.3" />
                
                {/* Glowing Eyes inside visor */}
                <circle cx="170" cy="210" r="8" fill="#fff" filter="url(#glow)" className="animate-pulse" />
                <circle cx="230" cy="210" r="8" fill="#fff" filter="url(#glow)" className="animate-pulse" />
                <line x1="140" y1="210" x2="260" y2="210" stroke="#00F5FF" strokeWidth="2" opacity="0.8" filter="url(#glow)" />
                
                {/* HUD Overlay inside Visor */}
                <text x="140" y="200" fill="#00F5FF" fontSize="8" fontFamily="monospace" opacity="0.7">REC</text>
                <circle cx="160" cy="197" r="2" fill="#FF004C" className="animate-pulse" />
                <text x="235" y="200" fill="#00F5FF" fontSize="8" fontFamily="monospace" opacity="0.7">TARGET</text>
              </motion.g>
            </svg>
          </motion.div>

        </div>
      </div>
    </section>
  );
}