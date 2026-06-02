import React from 'react';
import { Github, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-primary/20 relative overflow-hidden pt-16 pb-8">
      {/* Glowing top edge */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_10px_#00F5FF]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-sm bg-primary/20 border border-primary flex items-center justify-center">
                <span className="font-heading font-bold text-primary">TF</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-wider text-white">TECHFEST</span>
            </div>
            <p className="text-muted-foreground font-sans text-sm max-w-xs">
              IIT Bombay's annual science and technology festival. Engineering the future since inception.
            </p>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="font-mono text-sm text-primary tracking-widest uppercase mb-4">System Nodes</h4>
            <ul className="space-y-2">
              {['Competitions', 'Lectures', 'Exhibitions', 'Technoholix', 'Initiatives'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground hover:text-white font-sans text-sm transition-colors hover:pl-2 relative block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Col */}
          <div>
            <h4 className="font-mono text-sm text-primary tracking-widest uppercase mb-4">Comm Channels</h4>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Youtube].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 border border-border rounded-sm flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <p>© {new Date().getFullYear()} Techfest, IIT Bombay. All systems operational.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
