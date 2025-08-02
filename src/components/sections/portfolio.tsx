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

const portfolioItems = [
  {
    title: 'Fintech Mobile App',
    description: 'A revolutionary mobile banking application with a focus on user experience and security.',
    image: 'https://placehold.co/600x400.png',
    hint: 'mobile app',
    tags: ['UI/UX Design', 'Mobile App'],
  },
  {
    title: 'E-commerce Platform Redesign',
    description: 'Complete overhaul of a major online retailer, resulting in a 40% increase in conversions.',
    image: 'https://placehold.co/600x400.png',
    hint: 'web design',
    tags: ['Web Development', 'SEO'],
  },
  {
    title: 'SaaS Branding Initiative',
    description: 'Developed a new brand identity for a B2B software company, enhancing market presence.',
    image: 'https://placehold.co/600x400.png',
    hint: 'branding',
    tags: ['Brand Strategy'],
  },
  {
    title: 'Health & Wellness Portal',
    description: 'A comprehensive web portal for a healthcare provider, focusing on accessibility and user engagement.',
    image: 'https://placehold.co/600x400.png',
    hint: 'digital marketing',
    tags: ['Web Development', 'UI/UX Design'],
  },
   {
    title: 'Real Estate Analytics Dashboard',
    description: 'An intuitive data visualization tool for real estate professionals to track market trends.',
    image: 'https://placehold.co/600x400.png',
    hint: 'seo optimization',
    tags: ['Web Development', 'Data Visualization'],
  },
];

export default function Portfolio() {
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
              <div className="p-1">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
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
    </div>
  );
}
