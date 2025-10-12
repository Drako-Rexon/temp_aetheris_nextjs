import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Product() {
  return (
    <section id="product" className="py-16 sm:py-24 bg-secondary/30 dark:bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Flagship Product
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Discover the innovation we bring to the table with our custom-built SaaS solution.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div className="relative rounded-lg overflow-hidden p-1 bg-gradient-to-br from-primary to-accent">
            <Image
              src="https://picsum.photos/seed/product/800/600"
              alt="Our Product"
              width={800}
              height={600}
              className="rounded-md object-cover"
              data-ai-hint="software dashboard"
            />
          </div>
          <div>
            <h3 className="font-headline text-2xl font-bold mb-4">Frienzyyy</h3>
            <p className="text-muted-foreground mb-6">
              Tired of endless swiping and superficial chats? Frienzyyy is the dating app for those who know true connection isn't about perfectly posed photos—it's about authenticity. We believe that intimacy is built on conversation and compatibility, not just proximity. Our thoughtful matching system encourages deep, genuine dialogue from the very first tap. If you're looking for a partner who gets you, not just sees you, download Frienzyyy. Find your connection, not just your next match.
            </p>
            <Button asChild size="lg" className="group">
              <Link href="#">
                Learn More
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}