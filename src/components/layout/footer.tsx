import { Github, Instagram, Linkedin, Twitter, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg">
                <Zap className="h-5 w-5 text-white" fill="white" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight">Aetheris</span>
            </Link>
            <p className="text-muted-foreground text-lg max-w-sm">
              Architecting minimal, futuristic, and high-performance software systems for the next generation of global disruptors.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" className="glass-card rounded-xl hover:bg-primary hover:text-white transition-all duration-500" asChild>
                <Link href="#" aria-label="Twitter"><Twitter className="h-4 w-4" /></Link>
              </Button>
              <Button variant="outline" size="icon" className="glass-card rounded-xl hover:bg-primary hover:text-white transition-all duration-500" asChild>
                <Link href="https://github.com/AetherisDynamics" aria-label="GitHub"><Github className="h-4 w-4" /></Link>
              </Button>
              <Button variant="outline" size="icon" className="glass-card rounded-xl hover:bg-primary hover:text-white transition-all duration-500" asChild>
                <Link href="#" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary">Ecosystem</h4>
            <div className="flex flex-col gap-4">
              <Link href="/#services" className="text-muted-foreground hover:text-foreground transition-colors">Core Systems</Link>
              <Link href="/#product" className="text-muted-foreground hover:text-foreground transition-colors">Nexus AI</Link>
              <Link href="/#portfolio" className="text-muted-foreground hover:text-foreground transition-colors">Frontier Work</Link>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-secondary">Protocol</h4>
            <div className="flex flex-col gap-4">
              <Link href="/policies" className="text-muted-foreground hover:text-foreground transition-colors">Governance</Link>
              <Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">Data Privacy</Link>
              <Link href="/#contact" className="text-muted-foreground hover:text-foreground transition-colors">Uplink Status</Link>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground font-medium">
            &copy; {new Date().getFullYear()} Aetheris Dynamics. Crafted for the Beyond.
          </p>
          <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest opacity-50">
            <span>Server Status: Optimal</span>
            <span>Uptime: 99.99%</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;