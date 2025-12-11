'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Product() {
  return (
    <section id="product" className="py-20 sm:py-32 bg-secondary/30 dark:bg-card/30 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary),0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
            <Sparkles className="mr-2 h-4 w-4" />
            <span className="font-bold">Featured Innovation</span>
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our <span className="text-primary">Flagship</span> Product
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Discover the innovation we bring to the table with our custom-built SaaS solution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">
          <motion.div
            className="relative rounded-2xl overflow-hidden p-1 bg-gradient-to-br from-primary to-accent shadow-2xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-white/10 opacity-50 blur-xl animate-pulse" />
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="https://picsum.photos/seed/product/800/600"
                alt="Our Product"
                width={800}
                height={600}
                className="rounded-xl object-cover transition-transform duration-700 hover:scale-105"
                data-ai-hint="software dashboard"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-background/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-border/50 hidden md:flex animate-bounce delay-1000 duration-3000">
              <span className="text-center font-bold text-sm">Next Gen<br />Social</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="font-headline text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80">Frienzyyy</h3>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Tired of endless swiping and superficial chats? <strong className="text-foreground">Frienzyyy</strong> is the dating app for those who know true connection isn't about perfectly posed photos—it's about authenticity.
              </p>
              <p>
                We believe that intimacy is built on <span className="text-primary font-medium">conversation and compatibility</span>, not just proximity. Our thoughtful matching system encourages deep, genuine dialogue from the very first tap.
              </p>
              <p>
                If you're looking for a partner who gets you, not just sees you, download Frienzyyy. Find your connection, not just your next match.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="group h-12 px-8 text-lg rounded-full">
                <Link href="#">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full border-primary/50 hover:bg-primary/10">
                <Link href="#">
                  View Demo
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}