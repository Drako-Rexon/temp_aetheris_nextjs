'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Cpu, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Product() {
  return (
    <section id="product" className="py-32 relative overflow-hidden bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[40px] blur-3xl" />
            <div className="relative rounded-[40px] overflow-hidden border border-white/10 p-2 glass-card">
              <Image
                src="https://picsum.photos/seed/aetheris-product/1200/800"
                alt="Nexus AI Dashboard"
                width={1200}
                height={800}
                className="rounded-[32px] object-cover"
                data-ai-hint="futuristic interface"
              />
            </div>
            {/* Floating UI Elements */}
            <div className="absolute -top-10 -right-10 glass-card p-6 rounded-2xl animate-float hidden md:block">
              <Sparkles className="h-8 w-8 text-accent" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest">
              <Cpu className="h-4 w-4" />
              Flagship Release
            </div>
            <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter">
              Meet <span className="text-gradient">Nexus AI</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Nexus AI is our revolutionary autonomous platform designed to coordinate entire engineering teams. It doesn't just manage tasks—it anticipates roadblocks, optimizes code reviews, and synthesizes documentation in real-time.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-lg font-medium">
                <div className="h-2 w-2 rounded-full bg-primary" />
                Autonomous Workflow Scaling
              </div>
              <div className="flex items-center gap-4 text-lg font-medium">
                <div className="h-2 w-2 rounded-full bg-secondary" />
                Real-time Predictive Analytics
              </div>
              <div className="flex items-center gap-4 text-lg font-medium">
                <div className="h-2 w-2 rounded-full bg-accent" />
                Neural Documentation Engine
              </div>
            </div>
            <div className="pt-6">
              <Button asChild size="lg" className="h-14 px-10 text-lg group bg-foreground text-background hover:bg-foreground/90">
                <Link href="#" className="flex items-center gap-2">
                  Request Access
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}