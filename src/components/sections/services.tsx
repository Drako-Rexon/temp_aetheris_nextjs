'use client';


import { motion } from 'framer-motion';
import { Code, Smartphone, Palette, Cloud, Bot, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardTitle, CardHeader, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

const services = [
  {
    icon: <Code className="h-10 w-10" />,
    title: 'Web Development',
    description: 'We build high-performance, scalable web applications using modern technologies to drive your business forward.',
    longDescription: 'Our web development service focuses on creating robust, scalable, and secure web applications. We utilize the latest frameworks like Next.js and React to deliver lightning-fast performance and SEO-friendly structures. From simple landing pages to complex enterprise dashboards, we ensure your web presence is future-proof and accessible on all devices.',
    features: ['Custom Web App Development', 'E-commerce Solutions', 'Progressive Web Apps (PWA)', 'API Integration', 'CMS Development'],
  },
  {
    icon: <Smartphone className="h-10 w-10" />,
    title: 'Mobile App Development',
    description: 'From iOS to Android, we create seamless mobile experiences that connect you with your users on any device.',
    longDescription: 'We design and develop native and cross-platform mobile applications that provide exceptional user experiences. Whether you need an iOS app, an Android app, or a solution that works flawlessly on both, our team utilizes technologies like React Native and Flutter to speed up development without compromising quality.',
    features: ['iOS & Android App Development', 'Cross-Platform Solutions', 'App Store Optimization (ASO)', 'Mobile UI/UX Design', 'App Maintenance & Support'],
  },
  {
    icon: <Palette className="h-10 w-10" />,
    title: 'UI/UX Design',
    description: 'Our design team crafts intuitive and beautiful user interfaces that provide an exceptional user experience.',
    longDescription: 'User experience is at the heart of everything we do. Our design process involves deep user research, wireframing, prototyping, and usability testing. We create visually stunning interfaces that are not just beautiful but also intuitive, guiding users effortlessly towards their goals and increasing conversion rates.',
    features: ['User Research & Personas', 'Wireframing & Prototyping', 'Visual Design Systems', 'Usability Testing', 'Interaction Design'],
  },
  {
    icon: <Cloud className="h-10 w-10" />,
    title: 'Cloud & DevOps',
    description: 'We provide cloud infrastructure and DevOps solutions to streamline your development and deployment processes.',
    longDescription: 'Optimize your infrastructure and accelerate your deployment cycles with our Cloud and DevOps services. We help you migrate to the cloud, set up continuous integration and delivery (CI/CD) pipelines, and ensure your applications are secure, scalable, and highly available using providers like AWS, Azure, and Google Cloud.',
    features: ['Cloud Migration Strategy', 'CI/CD Pipeline Setup', 'Infrastructure as Code (IaC)', 'Security & Compliance', 'Performance Monitoring'],
  },
  {
    icon: <Bot className="h-10 w-10" />,
    title: 'AI & Automation',
    description: 'Leverage the power of AI to automate tasks, gain insights from data, and create intelligent applications.',
    longDescription: 'Transform your business with the power of Artificial Intelligence. We help you integrate machine learning models, natural language processing, and automation bots to streamline operations, personalize user experiences, and uncover valuable insights from your data.',
    features: ['Machine Learning Integration', 'Chatbot Development', 'Process Automation (RPA)', 'Data Analytics & Insights', 'Computer Vision Solutions'],
  },
];

type ServiceItem = (typeof services)[0];

const ServiceCard = ({ service, index, onClick }: { service: ServiceItem, index: number, onClick: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col bg-background/50 border-primary/10 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 group overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          {service.icon}
        </div>

        <CardHeader>
          <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
            {service.icon}
          </div>
          <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col flex-grow">
          <CardDescription className="text-base mb-6 flex-grow">{service.description}</CardDescription>
          <Button variant="outline" className="w-full mt-auto group-hover:bg-primary group-hover:text-white transition-colors border-primary/20" onClick={onClick}>
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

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
              <ServiceCard
                service={service}
                index={index}
                onClick={() => setSelectedService(service)}
              />
            </div>
          ))}
        </div>

        {selectedService && (
          <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
            <DialogContent className="sm:max-w-xl bg-background/95 backdrop-blur-xl border-primary/20">
              <DialogHeader>
                <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {selectedService.icon}
                </div>
                <DialogTitle className="text-3xl font-bold font-headline text-primary mb-2">{selectedService.title}</DialogTitle>
              </DialogHeader>

              <DialogDescription className="text-base text-foreground leading-relaxed">
                {selectedService.longDescription}
              </DialogDescription>

              <div className="mt-6">
                <h4 className="font-bold text-lg mb-3">Key Features</h4>
                <ul className="grid grid-cols-1 gap-2">
                  {selectedService.features?.map((feature, i) => (
                    <li key={i} className="flex items-center text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </section>
  );
}
