import { useMemo, useState, useEffect } from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { useMouseParallax } from '@/hooks/use-mouse-parallax';

interface FloaterData {
  id: number;
  type: string;
  xPos: number;
  yPos: number;
  size: number;
  depth: number;
  delay: number;
  duration: number;
}

interface FloaterItemProps {
  f: FloaterData;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  isMobile: boolean;
}

function FloaterItem({ f, mouseX, mouseY, isMobile }: FloaterItemProps) {
  const pX = useTransform(mouseX, (val) => (isMobile ? 0 : val * f.depth * -15));
  const pY = useTransform(mouseY, (val) => (isMobile ? 0 : val * f.depth * -15));

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${f.xPos}%`,
        top: `${f.yPos}%`,
        width: f.size,
        height: f.size,
        x: pX,
        y: pY,
        willChange: 'transform',
      }}
      animate={{
        y: [0, -20 * f.depth, 0],
        rotate: [0, 180, 360],
        opacity: [0.25, 0.65, 0.25],
      }}
      transition={{
        duration: f.duration,
        delay: f.delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <FloaterShape type={f.type} />
    </motion.div>
  );
}

export default function HeroFloaters() {
  const { x, y } = useMouseParallax();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const numFloaters = isMobile ? 6 : 14;

  const floaters = useMemo<FloaterData[]>(() => {
    const types = ['cube', 'ring', 'chip', 'orb', 'shard', 'bracket', 'trace'];
    return Array.from({ length: numFloaters }).map((_, i) => ({
      id: i,
      type: types[i % types.length],
      xPos: 5 + ((i * 13 + 7) % 90),
      yPos: 5 + ((i * 17 + 11) % 90),
      size: 30 + (i % 5) * 12,
      depth: 0.5 + (i % 3) * 0.5,
      delay: (i * 0.7) % 5,
      duration: 10 + (i % 4) * 5,
    }));
  }, [numFloaters]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {floaters.map((f) => (
        <FloaterItem key={f.id} f={f} mouseX={x} mouseY={y} isMobile={isMobile} />
      ))}
    </div>
  );
}

function FloaterShape({ type }: { type: string }) {
  switch (type) {
    case 'cube':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary opacity-60">
          <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fill="none" strokeWidth="2" />
          <path d="M50 10 L50 50 L90 70 M50 50 L10 70 M50 50 L90 30 M10 30 L50 50" fill="none" strokeWidth="1" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-secondary">
          <circle cx="50" cy="50" r="40" fill="none" strokeWidth="2" strokeDasharray="10 5" opacity="0.5" />
          <circle cx="50" cy="50" r="30" fill="none" strokeWidth="1" opacity="0.3" />
        </svg>
      );
    case 'chip':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-secondary fill-secondary/10">
          <rect x="25" y="25" width="50" height="50" rx="5" strokeWidth="2" />
          <rect x="35" y="35" width="30" height="30" strokeWidth="1" />
          <path d="M25 40 L15 40 M25 50 L15 50 M25 60 L15 60 M75 40 L85 40 M75 50 L85 50 M75 60 L85 60" strokeWidth="2" fill="none" />
          <path d="M40 25 L40 15 M50 25 L50 15 M60 25 L60 15 M40 75 L40 85 M50 75 L50 85 M60 75 L60 85" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'orb':
      return (
        <div
          className="w-full h-full rounded-full opacity-40 mix-blend-screen"
          style={{ background: 'radial-gradient(circle at center, #FF004C 0%, transparent 70%)' }}
        />
      );
    case 'shard':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-primary/20 stroke-primary">
          <polygon points="50,10 80,40 60,90 20,70 30,30" strokeWidth="1" />
          <polygon points="50,10 60,40 50,70 30,30" strokeWidth="0.5" fill="none" />
        </svg>
      );
    case 'bracket':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary opacity-60">
          <path d="M30 10 L10 10 L10 30 M70 10 L90 10 L90 30 M30 90 L10 90 L10 70 M70 90 L90 90 L90 70" fill="none" strokeWidth="4" />
        </svg>
      );
    case 'trace':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-secondary opacity-50">
          <polyline points="10,50 30,50 45,30 70,30 85,50 90,50" fill="none" strokeWidth="2" />
          <circle cx="90" cy="50" r="3" fill="currentColor" />
          <circle cx="10" cy="50" r="3" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}
