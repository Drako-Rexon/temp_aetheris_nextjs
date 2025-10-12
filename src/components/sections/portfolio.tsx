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
import img1 from '../../../public/images/1.png';
import img2 from '../../../public/images/2.png';

const portfolioItems = [
  {
    title: 'MonkeyMadness Website',
    description: 'We built a bold, jungle-inspired website for MonkeyMadness, blending playful animations with clean navigation to showcase their creative, data-driven brand.',
    image: img1,
    hint: 'Web app',
    tags: ['UI/UX Design', 'Web Development', 'Framer Motion', 'ReactJS', 'Tailwind CSS'],
    longDescription: 'We designed and developed a vibrant, personality-packed website for MonkeyMadness — a brand strategy agency that “eats, sleeps, and breathes” creativity. The site blends wild, jungle-inspired visuals with a clean, intuitive layout, reflecting the team’s unique mix of imaginative flair and data-driven expertise. Interactive animations, bold typography, and engaging copy bring their quirky brand identity to life, while the backend ensures fast loading and seamless responsiveness across all devices.',
    technologies: ['UI/UX Design', 'Web Development', 'Framer Motion', 'ReactJS', 'Tailwind CSS'],
  },
  {
    title: 'White Heaven Entertainments Website',
    description: 'We built a vibrant, experience-driven website for White Heaven Entertainments, showcasing their artist roster and curated events through bold visuals and intuitive navigation.',
    image: img2,
    hint: 'event branding',
    tags: ['Web Development', 'UI/UX Design', 'Framer Motion', 'ReactJS', 'Tailwind CSS', 'SEO'],
    longDescription: 'We crafted a dynamic site for White Heaven Entertainments — a creative events & artist management firm. The platform brings their mission to life with immersive visuals, artist profiles, and event showcases, making it easier for users to explore artists, upcoming events, and get in touch.',
    technologies: ['Next.js', 'Tailwind CSS', 'Headless CMS', 'Responsive Design'],
  },
  {
    title: 'SaaS Branding Initiative',
    description: 'Developed a new brand identity for a B2B software company, enhancing market presence.',
    image: 'https://picsum.photos/seed/branding/600/400',
    hint: 'branding',
    tags: ['Brand Strategy'],
    longDescription: 'Our team worked closely with a B2B SaaS client to craft a new brand identity from the ground up. This included market research, competitor analysis, logo design, messaging workshops, and creating a comprehensive brand style guide. The new brand was instrumental in securing a new round of funding and increasing market share.',
    technologies: ['Figma', 'Adobe Illustrator', 'Google Fonts'],
  },
  {
    title: 'Health & Wellness Portal',
    description: 'A comprehensive web portal for a healthcare provider, focusing on accessibility and user engagement.',
    image: 'https://picsum.photos/seed/health/600/400',
    hint: 'digital marketing',
    tags: ['Web Development', 'UI/UX Design'],
    longDescription: 'We designed and built a WCAG-compliant web portal for a major healthcare provider. The platform provides patients with secure access to their health records, appointment scheduling, and educational resources. The user-centered design process ensured the portal is intuitive and accessible for all users, including those with disabilities.',
    technologies: ['React', 'Redux', 'Ruby on Rails', 'WCAG 2.1'],
  },
  {
    title: 'Real Estate Analytics Dashboard',
    description: 'An intuitive data visualization tool for real estate professionals to track market trends.',
    image: 'https://picsum.photos/seed/realestate/600/400',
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
    <div id="portfolio" className="container mx-auto px-4 py-16 sm:py-24">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Featured Work</h2>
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
