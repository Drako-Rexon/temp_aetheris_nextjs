import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center bg-gradient-to-b from-background to-secondary/30 dark:from-background dark:to-card/20 md:min-h-screen">
       <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(168,153,221,0.1),rgba(255,255,255,0))]"></div>
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Crafting Digital Excellence
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          OrbiQ delivers innovative web development, stunning UI/UX design, and strategic branding to elevate your digital presence.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="#contact">
              Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/services">
              Explore Our Services <FileText className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
