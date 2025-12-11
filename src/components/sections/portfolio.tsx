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
import { motion } from 'framer-motion';
import img1 from '../../../public/images/1.png';
import img2 from '../../../public/images/2.png';

import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

const portfolioItems = [
  {
    title: 'Frienzyyy - Start a Conversation',
    description: 'A revolutionary dating app that prioritizes conversation and compatibility over superficial swipes. Connect through genuine dialogue.',
    image: 'https://picsum.photos/seed/product/800/600',
    hint: 'dating app mobile interface',
    tags: ['Mobile App', 'Full Stack', 'Real-time Chat', 'AI Matching'],
    longDescription: 'Frienzyyy is designed to break the cycle of superficial dating apps. By enforcing a "conversation-first" approach, we ensure that connections are built on shared interests and values. The app features intelligent ice-breakers, compatibility quizzes, and a secure environment for genuine interactions. It’s not just about meeting someone; it’s about meeting the right someone.',
    technologies: ['React Native', 'Node.js', 'Socket.io', 'MongoDB', 'AWS'],
    link: '#', // Add actual link if available
  },
  {
    title: 'MonkeyMadness Website',
    description: 'We built a bold, jungle-inspired website for MonkeyMadness, blending playful animations with clean navigation to showcase their creative, data-driven brand.',
    image: img1,
    hint: 'Web app',
    tags: ['UI/UX Design', 'Web Development', 'Framer Motion', 'ReactJS', 'Tailwind CSS'],
    longDescription: 'We designed and developed a vibrant, personality-packed website for MonkeyMadness — a brand strategy agency that “eats, sleeps, and breathes” creativity. The site blends wild, jungle-inspired visuals with a clean, intuitive layout, reflecting the team’s unique mix of imaginative flair and data-driven expertise. Interactive animations, bold typography, and engaging copy bring their quirky brand identity to life, while the backend ensures fast loading and seamless responsiveness across all devices.',
    technologies: ['UI/UX Design', 'Web Development', 'Framer Motion', 'ReactJS', 'Tailwind CSS'],
    link: 'https://monkeymadness.com',
  },
  {
    title: 'White Heaven Entertainments Website',
    description: 'We built a vibrant, experience-driven website for White Heaven Entertainments, showcasing their artist roster and curated events through bold visuals and intuitive navigation.',
    image: img2,
    hint: 'event branding',
    tags: ['Web Development', 'UI/UX Design', 'Framer Motion', 'ReactJS', 'Tailwind CSS', 'SEO'],
    longDescription: 'We crafted a dynamic site for White Heaven Entertainments — a creative events & artist management firm. The platform brings their mission to life with immersive visuals, artist profiles, and event showcases, making it easier for users to explore artists, upcoming events, and get in touch.',
    technologies: ['Next.js', 'Tailwind CSS', 'Headless CMS', 'Responsive Design'],
    link: 'https://whiteheavenentertainments.com',
  },
  {
    title: 'SaaS Branding Initiative',
    description: 'Developed a new brand identity for a B2B software company, enhancing market presence.',
    image: 'https://picsum.photos/seed/branding/600/400',
    hint: 'branding',
    tags: ['Brand Strategy'],
    longDescription: 'Our team worked closely with a B2B SaaS client to craft a new brand identity from the ground up. This included market research, competitor analysis, logo design, messaging workshops, and creating a comprehensive brand style guide. The new brand was instrumental in securing a new round of funding and increasing market share.',
    technologies: ['Figma', 'Adobe Illustrator', 'Google Fonts'],
    link: '#',
  },
  {
    title: 'Health & Wellness Portal',
    description: 'A comprehensive web portal for a healthcare provider, focusing on accessibility and user engagement.',
    image: 'https://picsum.photos/seed/health/600/400',
    hint: 'digital marketing',
    tags: ['Web Development', 'UI/UX Design'],
    longDescription: 'We designed and built a WCAG-compliant web portal for a major healthcare provider. The platform provides patients with secure access to their health records, appointment scheduling, and educational resources. The user-centered design process ensured the portal is intuitive and accessible for all users, including those with disabilities.',
    technologies: ['React', 'Redux', 'Ruby on Rails', 'WCAG 2.1'],
    link: '#',
  },
  {
    title: 'Real Estate Analytics Dashboard',
    description: 'An intuitive data visualization tool for real estate professionals to track market trends.',
    image: 'https://picsum.photos/seed/realestate/600/400',
    hint: 'seo optimization',
    tags: ['Web Development', 'Data Visualization'],
    longDescription: 'We created a powerful data visualization dashboard for a real estate analytics firm. The tool allows agents to track market trends, compare property values, and generate custom reports. Using D3.js, we built interactive charts and maps that make complex data easy to understand and act upon.',
    technologies: ['React', 'D3.js', 'Python (Flask)', 'Google Maps API'],
    link: '#',
  },
];

type PortfolioItem = (typeof portfolioItems)[0];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  return (
    <section id="portfolio" className="bg-secondary/20 dark:bg-background py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-4">Our Featured Work</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            We transform ideas into impactful digital products. Here's a glimpse of our capabilities.
          </p>
        </motion.div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {portfolioItems.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-6">
                <div onClick={() => setSelectedProject(item)} role="button">
                  <Card className="h-full overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-primary/50 cursor-pointer group flex flex-col">
                    <CardContent className="p-0 relative overflow-hidden aspect-video">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={item.hint}
                      />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-bold text-lg px-4 py-2 border border-white/50 rounded-full backdrop-blur-md">View Details</span>
                      </div>
                    </CardContent>
                    <CardHeader className="flex-grow">
                      <CardTitle className="line-clamp-1 group-hover:text-primary transition-colors text-xl">{item.title}</CardTitle>
                      <CardDescription className="mt-2 line-clamp-2 text-base">{item.description}</CardDescription>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.slice(0, 3).map(tag => <Badge key={tag} variant="secondary" className="bg-secondary/50">{tag}</Badge>)}
                      </div>
                    </CardHeader>
                    <div className="p-6 pt-0 mt-auto">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                        Read Case Study
                      </Button>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-12 h-12 w-12 border-primary/20 text-primary hover:bg-primary/20" />
          <CarouselNext className="hidden sm:flex -right-12 h-12 w-12 border-primary/20 text-primary hover:bg-primary/20" />
        </Carousel>

        {selectedProject && (
          <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
            <DialogContent className="sm:max-w-4xl bg-background/95 backdrop-blur-xl border-primary/20 max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold font-headline text-primary">{selectedProject.title}</DialogTitle>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tags.map(tag => <Badge key={tag} variant="default" className="bg-primary hover:bg-primary/80">{tag}</Badge>)}
                </div>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-border/50 aspect-video md:aspect-auto">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                    data-ai-hint={selectedProject.hint}
                  />
                </div>
                <div className="flex flex-col h-full">
                  <DialogDescription className="text-base text-muted-foreground leading-relaxed flex-grow">
                    {selectedProject.longDescription}
                  </DialogDescription>
                  <div className="mt-8 space-y-6">
                    <div>
                      <h4 className="font-bold text-lg mb-3 flex items-center">
                        <span className="w-1 h-6 bg-accent mr-2 rounded-full"></span>
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map(tech => <Badge key={tech} variant="outline" className="border-primary/30 text-primary">{tech}</Badge>)}
                      </div>
                    </div>

                    {selectedProject.link && (
                      <Button asChild className="w-full sm:w-auto text-lg h-12 rounded-full" size="lg">
                        <Link href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                          Visit Work <ExternalLink className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </section>
  );
}
