import React from 'react';
import { Youtube, Linkedin, Twitter, Instagram } from 'lucide-react';
import { Link } from 'wouter';

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/techfest_iitbombay/',
    icon: Instagram,
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com/techfest_iitb',
    icon: Twitter,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/iitbombaytechfest/',
    icon: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/user/techfestiitbombay',
    icon: Youtube,
  },
  {
    label: 'LinkedIn',
    href: 'https://in.linkedin.com/company/techfest',
    icon: Linkedin,
  },
];

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Features', href: '/features' },
  { name: 'Innovation', href: '/innovation' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Evolution', href: '/evolution' },
  { name: 'Contact', href: '/contact' },
];

const QUICK_LINKS = [
  { name: 'Competitions', href: 'https://techfest.org/competitions' },
  { name: 'Lectures', href: 'https://techfest.org/lectures' },
  { name: 'Exhibitions', href: 'https://techfest.org/exhibitions' },
  { name: 'Technoholix', href: 'https://techfest.org/technoholix' },
  { name: 'Initiatives', href: 'https://techfest.org/initiatives' },
  { name: 'CA Program', href: 'https://ca.techfest.org/' },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-primary/20 relative overflow-hidden pt-16 pb-8">
      {/* Glowing top edge */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_10px_#00F5FF]" />

      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-cyber opacity-5 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-sm bg-primary/20 border border-primary flex items-center justify-center">
                <span className="font-heading font-bold text-primary text-xs">TF</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-wider text-white">TECHFEST</span>
            </div>
            <p className="text-muted-foreground font-sans text-sm max-w-xs leading-relaxed mb-4">
              Asia's largest science and technology festival. IIT Bombay's annual showcase of innovation, engineering and the future.
            </p>
            <p className="text-xs font-mono text-primary/60">EST. 1998 // IIT BOMBAY</p>
          </div>

          {/* Pages Col */}
          <div>
            <h4 className="font-mono text-xs text-primary tracking-widest uppercase mb-5">Navigate</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-white font-sans text-sm transition-all hover:pl-2 relative block group"
                  >
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-px bg-primary transition-all group-hover:w-1.5" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Col */}
          <div>
            <h4 className="font-mono text-xs text-primary tracking-widest uppercase mb-5">System Nodes</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-white font-sans text-sm transition-all hover:pl-2 relative block group"
                  >
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-px bg-primary transition-all group-hover:w-1.5" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Col */}
          <div>
            <h4 className="font-mono text-xs text-primary tracking-widest uppercase mb-5">Comm Channels</h4>
            <div className="flex flex-wrap gap-3 mb-6">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-testid={`link-social-${label.toLowerCase().replace(/\s|\//g, '-')}`}
                  className="w-10 h-10 border border-border rounded-sm flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono text-muted-foreground">
                <span className="text-primary">IG</span> @techfest_iitbombay
              </p>
              <p className="text-xs font-mono text-muted-foreground">
                <span className="text-primary">X</span> @Techfest_IITB
              </p>
              <p className="text-xs font-mono text-muted-foreground">
                <span className="text-primary">FB</span> 2.68M+ followers
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <p>© {new Date().getFullYear()} Techfest, IIT Bombay. All systems operational.</p>
          <div className="flex gap-6">
            <a href="https://techfest.org/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              techfest.org
            </a>
            <a href="https://techfest.org/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              Privacy Protocol
            </a>
            <a href="https://techfest.org/contact" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
