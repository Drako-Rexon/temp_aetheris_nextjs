import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="relative bg-background border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      <div className="container relative mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold font-headline mb-2">OrbiQ Solutions</h3>
            <p className="text-sm text-muted-foreground">
              Making designs fabulous, one pixel at a time.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              &copy; {new Date().getFullYear()} OrbiQ Solutions. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4">Home</Link>
            <Link href="/#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4">Services</Link>
            <Link href="/#product" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4">Our Product</Link>
            <Link href="/policies" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4">Policies</Link>
            <Link href="/privacy-policy" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4">Privacy Policy</Link>
          </div>
          <div className="flex items-center gap-2">
            {[
              { icon: Twitter, label: 'Twitter', href: '#' },
              { icon: Github, label: 'GitHub', href: 'https://github.com/OrbiQSolutions' },
              { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/orbiq-solutions' },
              { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/orbiq.solutions' }
            ].map((social) => (
              <Button key={social.label} variant="ghost" size="icon" className="hover:bg-primary/20 hover:text-primary transition-all duration-300" asChild>
                <Link href={social.href} target="_blank" aria-label={social.label}>
                  <social.icon className="h-5 w-5" />
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;