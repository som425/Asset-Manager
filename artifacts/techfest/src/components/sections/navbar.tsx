import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Features', href: '/features' },
  { name: 'Innovation', href: '/innovation' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Evolution', href: '/evolution' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-sm bg-primary/20 border border-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.3)] group-hover:bg-primary/40 transition-colors">
            <span className="font-heading font-bold text-primary text-xs">TF</span>
          </div>
          <span className="font-heading font-bold text-xl tracking-wider text-glow-cyan">TECHFEST</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-medium font-sans uppercase tracking-widest transition-all relative group ${
                  isActive ? 'text-primary text-glow-cyan' : 'text-muted-foreground hover:text-primary hover:text-glow-cyan'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-2 left-0 h-0.5 bg-primary shadow-[0_0_10px_#00F5FF] transition-all ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
          <a
            href="https://techfest.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-5 py-2 bg-primary/10 border border-primary text-primary font-heading text-xs tracking-widest hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_#00F5FF] transition-all duration-300 uppercase"
          >
            Register
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          data-testid="button-mobile-menu"
          className="lg:hidden text-primary p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-border"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 text-sm font-medium font-sans uppercase tracking-widest border-b border-border/40 last:border-0 transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <a
                href="https://techfest.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 py-3 text-center border border-primary text-primary font-heading text-sm tracking-widest uppercase"
              >
                Register
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
