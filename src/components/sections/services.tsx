'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Palette, Cloud, Bot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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

const ServiceCard = ({ service }: { service: typeof services[0] }) => {
  return (
    <div className="group h-80 w-full [perspective:1000px]">
      <Card
        className="relative h-full w-full rounded-xl shadow-lg transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
      >
        <div className="absolute inset-0 w-full h-full bg-card rounded-xl [backface-visibility:hidden] flex flex-col items-center justify-center p-6 border">
          <div
            className="mb-4 p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
          >
            {service.icon}
          </div>
          <CardTitle className="font-headline text-2xl font-semibold">{service.title}</CardTitle>
        </div>
        <div className="absolute inset-0 w-full h-full bg-accent rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden] flex items-center justify-center">
          <CardContent className="p-6 text-center text-accent-foreground">
            <p className="text-base">{service.description}</p>
          </CardContent>
        </div>
      </Card>
    </div>
  );
};

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Services</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            We provide a wide range of software services to help your business grow.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
