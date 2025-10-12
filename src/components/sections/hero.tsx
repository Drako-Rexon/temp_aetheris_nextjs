import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-background md:min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 dark:from-primary/5 dark:to-accent/5 animate-[move-gradient_15s_ease-in-out_infinite] bg-[length:400%_400%]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(101,88,191,0.1),rgba(255,255,255,0))]"></div>
      
      <div className="container relative mx-auto px-4 text-center">
        <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Innovative Software Solutions
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
          Turning ideas into impactful digital solutions
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="group relative overflow-hidden">
             <Link href="/#services" className="flex items-center">
              <span className="flex items-center">
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></div>
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="group relative">
            <Link href="/policies" className="flex items-center">
              <span className="flex items-center">
                Our Policies
                <FileText className="ml-2 h-5 w-5" />
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
