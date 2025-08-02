'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const portfolioItems = [
  {
    title: 'Fintech Mobile App',
    description: 'A revolutionary mobile banking application with a focus on user experience and security.',
    image: 'https://placehold.co/600x400.png',
    hint: 'mobile app',
    tags: ['UI/UX Design', 'App Development'],
    longDescription: 'We partnered with a fintech startup to design and develop a next-generation mobile banking app. The project involved extensive user research, a complete UI/UX overhaul, and implementation of top-tier security features including biometric authentication. The result was a 5-star app store rating and a 200% increase in user engagement.',
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
  },
  {
    title: 'E-commerce Platform Redesign',
    description: 'Complete overhaul of a major online retailer, resulting in a 40% increase in conversions.',
    image: 'https://placehold.co/600x400.png',
    hint: 'web design',
    tags: ['Web Development', 'SEO'],
    longDescription: 'We led the full-stack redesign of a high-traffic e-commerce platform. Our team optimized the checkout flow, improved site performance by 60%, and implemented a new SEO strategy that boosted organic traffic by over 150%. The project resulted in a 40% increase in conversion rate within the first quarter post-launch.',
    technologies: ['Next.js', 'TypeScript', 'Vercel', 'Stripe API'],
  },
  {
    title: 'SaaS Branding Initiative',
    description: 'Developed a new brand identity for a B2B software company, enhancing market presence.',
    image: 'https://placehold.co/600x400.png',
    hint: 'branding',
    tags: ['Brand Strategy'],
    longDescription: 'Our team worked closely with a B2B SaaS client to craft a new brand identity from the ground up. This included market research, competitor analysis, logo design, messaging workshops, and creating a comprehensive brand style guide. The new brand was instrumental in securing a new round of funding and increasing market share.',
    technologies: ['Figma', 'Adobe Illustrator', 'Google Fonts'],
  },
  {
    title: 'Health & Wellness Portal',
    description: 'A comprehensive web portal for a healthcare provider, focusing on accessibility and user engagement.',
    image: 'https://placehold.co/600x400.png',
    hint: 'digital marketing',
    tags: ['Web Development', 'UI/UX Design'],
    longDescription: 'We designed and built a WCAG-compliant web portal for a major healthcare provider. The platform provides patients with secure access to their health records, appointment scheduling, and educational resources. The user-centered design process ensured the portal is intuitive and accessible for all users, including those with disabilities.',
    technologies: ['React', 'Redux', 'Ruby on Rails', 'WCAG 2.1'],
  },
   {
    title: 'Real Estate Analytics Dashboard',
    description: 'An intuitive data visualization tool for real estate professionals to track market trends.',
    image: 'https://placehold.co/600x400.png',
    hint: 'seo optimization',
    tags: ['Web Development', 'Data Visualization'],
    longDescription: 'We created a powerful data visualization dashboard for a real estate analytics firm. The tool allows agents to track market trends, compare property values, and generate custom reports. Using D3.js, we built interactive charts and maps that make complex data easy to understand and act upon.',
    technologies: ['React', 'D3.js', 'Python (Flask)', 'Google Maps API'],
  },
];

type PortfolioItem = (typeof portfolioItems)[0];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  return (
    <div className="container mx-auto px-4">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Featured Work</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
          We transform ideas into impactful digital products. Here's a glimpse of our capabilities.
        </p>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {portfolioItems.map((item, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1" onClick={() => setSelectedProject(item)} role="button">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover"
                      data-ai-hint={item.hint}
                    />
                  </CardContent>
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription className="mt-2">{item.description}</CardDescription>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>

      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold">{selectedProject.title}</DialogTitle>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedProject.tags.map(tag => <Badge key={tag} variant="default">{tag}</Badge>)}
              </div>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
                <div>
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      width={800}
                      height={600}
                      className="w-full h-auto rounded-lg object-cover"
                      data-ai-hint={selectedProject.hint}
                    />
                </div>
                <div>
                    <DialogDescription className="text-base text-foreground">
                        {selectedProject.longDescription}
                    </DialogDescription>
                    <h4 className="font-bold text-lg mt-6 mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
                    </div>
                </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
