import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-secondary/50 dark:bg-card/50 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
             <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} OrbiQ Solutions. All rights reserved.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link href="/#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</Link>
            <Link href="/#product" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Our Product</Link>
            <Link href="/policies" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Policies</Link>
            <Link href="/privacy-policy" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" target="_blank" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="https://github.com/OrbiQSolutions" target="_blank" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
               <Link href="https://www.linkedin.com/company/orbiq-solutions" target="_blank" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </Link>
            </Button>
             <Button variant="ghost" size="icon" asChild>
               <Link href="https://www.instagram.com/orbiq.solutions" target="_blank" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;