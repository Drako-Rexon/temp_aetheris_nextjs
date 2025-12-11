'use client';

import { motion } from 'framer-motion';
import { Code, Smartphone, Palette, Cloud, Bot, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: <Code className="h-10 w-10" />,
    title: 'Web Development',
    description: 'We build high-performance, scalable web applications using modern technologies to drive your business forward. Our solutions are tailored to your needs, ensuring a seamless user experience across all devices.',
  },
  {
    icon: <Smartphone className="h-10 w-10" />,
    title: 'Mobile App Development',
    description: 'From iOS to Android, we create seamless mobile experiences that connect you with your users on any device. We focus on performance, usability, and a beautiful design to make your app stand out.',
  },
  {
    icon: <Palette className="h-10 w-10" />,
    title: 'UI/UX Design',
    description: 'Our design team crafts intuitive and beautiful user interfaces that provide an exceptional user experience. We conduct user research and testing to ensure your product is both functional and delightful.',
  },
  {
    icon: <Cloud className="h-10 w-10" />,
    title: 'Cloud & DevOps',
    description: 'We provide cloud infrastructure and DevOps solutions to streamline your development and deployment processes. Our services include CI/CD, containerization, and infrastructure as code.',
  },
  {
    icon: <Bot className="h-10 w-10" />,
    title: 'AI & Automation',
    description: 'Leverage the power of AI to automate tasks, gain insights from data, and create intelligent applications. We specialize in machine learning models, natural language processing, and computer vision.',
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group h-80 w-full [perspective:1000px]"
    >
      <div
        className="relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
      >
        {/* Front Face */}
        <Card className="absolute inset-0 w-full h-full bg-background/50 backdrop-blur-sm border-primary/20 rounded-xl [backface-visibility:hidden] flex flex-col items-center justify-center p-6 shadow-xl hover:border-primary/50 transition-colors">
          <div
            className="mb-6 p-4 rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 shadow-[0_0_15px_rgba(var(--primary),0.3)]"
          >
            {service.icon}
          </div>
          <CardTitle className="font-headline text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70">{service.title}</CardTitle>
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
          </div>
        </Card>

        {/* Back Face */}
        <Card className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary to-accent text-primary-foreground rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden] flex items-center justify-center shadow-2xl overflow-hidden border-none">
          <div className="absolute inset-0 bg-black/10" />
          <CardContent className="relative p-6 text-center z-10">
            <p className="text-base font-medium leading-relaxed">{service.description}</p>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/20 blur-[100px] rounded-full opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-accent/20 blur-[100px] rounded-full opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-500">Our Expertise</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            As a premier software solutions agency, we craft digital experiences that redefine industries.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-2rem)] flex-grow-0 flex-shrink-0">
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
