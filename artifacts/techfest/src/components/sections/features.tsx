import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Eye, Cpu, Orbit, Fingerprint, ShieldAlert } from 'lucide-react';

const FEATURES = [
  {
    icon: Brain,
    title: 'Neural Intelligence',
    desc: 'Advanced neural network processing simulating complex human cognition patterns.',
    color: 'primary'
  },
  {
    icon: Eye,
    title: 'Cyber Vision',
    desc: 'Next-gen computer vision systems with real-time multi-spectral analysis.',
    color: 'secondary'
  },
  {
    icon: Cpu,
    title: 'Adaptive Robotics',
    desc: 'Self-learning robotic systems capable of autonomous environment adaptation.',
    color: 'primary'
  },
  {
    icon: Orbit,
    title: 'Quantum Processing',
    desc: 'Harnessing quantum states for unprecedented computational breakthroughs.',
    color: 'secondary'
  },
  {
    icon: Fingerprint,
    title: 'Human Augmentation',
    desc: 'Seamless merging of biological potential with synthetic cybernetic enhancements.',
    color: 'primary'
  },
  {
    icon: ShieldAlert,
    title: 'AI Security Matrix',
    desc: 'Autonomous threat detection utilizing predictive behavioral modeling algorithms.',
    color: 'accent'
  }
];

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08, duration: 0.6, ease: "easeOut" }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50, rotateX: 20 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-card/30 relative border-y border-border">
      <div className="absolute inset-0 bg-cyber-scanline opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono text-secondary tracking-[0.3em] uppercase mb-2 text-glow-purple">System Capabilities</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold uppercase text-white tracking-wide">
            Core <span className="text-primary text-glow-cyan">Matrix</span>
          </h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-[1000px]"
        >
          {FEATURES.map((feature, idx) => {
            const isPrimary = feature.color === 'primary';
            const isSecondary = feature.color === 'secondary';
            const isAccent = feature.color === 'accent';
            
            const colorClass = isPrimary ? 'text-primary' : isSecondary ? 'text-secondary' : 'text-accent';
            const borderGlow = isPrimary ? 'hover:shadow-[0_0_30px_rgba(0,245,255,0.2)] hover:border-primary' 
                             : isSecondary ? 'hover:shadow-[0_0_30px_rgba(138,43,226,0.2)] hover:border-secondary'
                             : 'hover:shadow-[0_0_30px_rgba(255,0,76,0.2)] hover:border-accent';

            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className={`p-8 bg-background border border-border rounded-lg transition-all duration-300 ease-out hover:-translate-y-2 group relative overflow-hidden ${borderGlow}`}
              >
                {/* Decorative corner brackets */}
                <div className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 transition-colors duration-300 opacity-50 group-hover:opacity-100 ${isPrimary ? 'border-primary' : isSecondary ? 'border-secondary' : 'border-accent'}`} />
                <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 transition-colors duration-300 opacity-50 group-hover:opacity-100 ${isPrimary ? 'border-primary' : isSecondary ? 'border-secondary' : 'border-accent'}`} />

                <feature.icon className={`w-10 h-10 mb-6 transition-transform duration-300 group-hover:scale-110 ${colorClass}`} />
                <h4 className="text-xl font-heading font-bold text-white mb-3 tracking-wide">{feature.title}</h4>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
