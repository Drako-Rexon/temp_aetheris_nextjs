'use client';

import { motion } from 'framer-motion';
import { Code, Smartphone, Palette, Cloud, Bot, Layers } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: <Code className="h-8 w-8" />,
    title: 'Web Systems',
    description: 'Ultra-fast, React-based architectures designed for massive scale and seamless user transitions.',
    details: 'We utilize Next.js 15, Turbopack, and edge computing to ensure your platform loads in milliseconds globally.',
  },
  {
    icon: <Bot className="h-8 w-8" />,
    title: 'AI Synthesis',
    description: 'Integrating LLMs and generative agents directly into your business workflows for automated growth.',
    details: 'Custom vector databases, semantic search, and agentic workflows built with Genkit and Gemini.',
  },
  {
    icon: <Smartphone className="h-8 w-8" />,
    title: 'Mobile Core',
    description: 'Native-feel applications that live in the pockets of your users, built with cross-platform excellence.',
    details: 'React Native & Expo solutions that share 90% of business logic with your web platform.',
  },
  {
    icon: <Palette className="h-8 w-8" />,
    title: 'Aesthetic UX',
    description: 'Design that feels like the future. Minimal, intuitive, and focused on functional beauty.',
    details: 'Hi-fidelity prototypes, user journey mapping, and a focus on micro-interactions that delight.',
  },
  {
    icon: <Cloud className="h-8 w-8" />,
    title: 'Cloud Edge',
    description: 'Serverless deployment strategies that minimize costs while maximizing uptime and security.',
    details: 'Terraform, Docker, and Kubernetes management optimized for Firebase and Google Cloud.',
  },
  {
    icon: <Layers className="h-8 w-8" />,
    title: 'Agile Strategy',
    description: 'Consulting that scales your team alongside your code. Sprint-ready from day zero.',
    details: 'Technical debt audits, workflow optimization, and fractional CTO services for rapid growth.',
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative h-[400px] w-full [perspective:1000px]"
    >
      <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front Side */}
        <div className="absolute inset-0 w-full h-full glass-card rounded-3xl [backface-visibility:hidden] flex flex-col items-center justify-center p-8 text-center">
          <div className="mb-6 p-5 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-500">
            {service.icon}
          </div>
          <h3 className="font-headline text-2xl font-bold mb-4">{service.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{service.description}</p>
          <div className="absolute bottom-8 text-[10px] uppercase tracking-widest font-black text-primary/40">Hover to expand</div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 w-full h-full bg-primary rounded-3xl [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col items-center justify-center p-8 text-center text-white overflow-hidden">
          <div className="absolute top-0 right-0 p-12 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <h3 className="font-headline text-2xl font-bold mb-6">Capabilities</h3>
          <p className="text-lg opacity-90 leading-relaxed mb-8">{service.details}</p>
          <div className="flex gap-2">
            <div className="h-1 w-8 bg-white/40 rounded-full" />
            <div className="h-1 w-8 bg-white rounded-full" />
            <div className="h-1 w-8 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <section id="services" className="py-32 relative bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-headline text-4xl md:text-6xl font-bold mb-6"
          >
            Engineering <br /><span className="text-gradient">Possibilities</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground"
          >
            We deploy advanced technologies to solve the most complex digital challenges.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}