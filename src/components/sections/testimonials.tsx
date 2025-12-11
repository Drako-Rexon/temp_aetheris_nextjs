'use client';

import * as React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote, Linkedin, Twitter, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import shubham from '../../../public/images/shubham.jpg';
import { ClientStoryCard } from '@/components/ui/client-story-card';

const allTestimonials = [
  "OrbiQ delivered the MonkeyMadness and White Heaven websites with stunning animations, clean and neat layouts, and smooth user experiences. Their attention to detail and creative execution make them the perfect choice for anyone seeking visually engaging and well-crafted websites.",
  "The brand strategy developed by OrbiQ gave our company a fresh, modern identity. We've seen a huge increase in brand recognition.",
  "I was blown away by the UI/UX design process. The team was collaborative, insightful, and delivered an interface our users love.",
  "Thanks to OrbiQ's SEO optimization, our website now ranks on the first page for our target keywords. Our organic traffic has tripled!",
  "The agile consulting provided by OrbiQ transformed our internal workflows. We're now more efficient and collaborative than ever before.",
  "Working with OrbiQ on our mobile app was a fantastic experience. Their attention to detail and expertise in app development was incredible.",
  "A truly professional team. They understood our vision for a new brand and executed it perfectly.",
  "Our new website is not only beautiful but also incredibly fast. The development team at OrbiQ are true experts.",
  "The mobile app developed by OrbiQ has exceeded all our expectations. It's intuitive, fast, and has received amazing feedback from our users.",
];

type Testimonial = {
  name: string;
  title: string;
  avatar: string;
  hint: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
  };
} & ({
  type: 'text';
  quote: string;
} | {
  type: 'video';
  videoUrl: string;
  quote: string;
  videoThumbnail: string;
});


export default function Testimonials() {

  const testimonials: Testimonial[] = [
    {
      type: 'text',
      name: 'Shubham Mishra',
      title: 'Founder, White Heaven Entertainment & Monkey Madness Pvt Ltd',
      avatar: shubham.src,
      hint: 'man portrait',
      quote: allTestimonials[0],
      socials: {
        linkedin: 'https://www.linkedin.com/in/shubhammishra/',
      },
    },
  ];

  return (
    <section id="testimonials" className="bg-secondary/50 dark:bg-card/20 py-20 sm:py-32 overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-4">
            What Our <span className="text-primary">Clients</span> Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Real stories from businesses we've helped transform.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-2rem)] min-w-[300px] max-w-md flex-grow-0"
            >
              {testimonial.type === 'text' ? (
                <ClientStoryCard
                  quote={testimonial.quote}
                  author={testimonial.name}
                  role={testimonial.title}
                  avatar={testimonial.avatar}
                  className="h-full"
                />
              ) : (
                <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-primary/50 dark:bg-card/50 backdrop-blur-sm border-border/50 group">
                  {testimonial.type === 'video' ? (
                    <a href={testimonial.videoUrl} target="_blank" rel="noopener noreferrer" className="relative group/video block h-48 w-full overflow-hidden">
                      <img src={testimonial.videoThumbnail} alt={`Video testimonial from ${testimonial.name}`} className="w-full h-full object-cover transition-transform duration-500 group-hover/video:scale-110" data-ai-hint="video thumbnail" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity duration-300">
                        <PlayCircle className="h-16 w-16 text-white drop-shadow-lg transform scale-90 group-hover/video:scale-100 transition-transform" />
                      </div>
                    </a>
                  ) : (
                    <CardContent className="p-8 text-center flex-grow flex flex-col items-center">
                      <div className="mb-6 p-3 bg-primary/10 rounded-full">
                        <Quote className="h-8 w-8 text-primary" />
                      </div>
                      <p className="text-lg text-muted-foreground italic leading-relaxed">"{testimonial.quote}"</p>
                    </CardContent>
                  )}
                  <CardFooter className="mt-auto flex flex-col items-center gap-4 bg-background/30 p-6 border-t border-border/50">
                    <Avatar className="w-16 h-16 border-2 border-primary/20 shadow-md">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} className="object-cover" data-ai-hint={testimonial.hint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <p className="text-lg font-bold group-hover:text-primary transition-colors">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                    {testimonial.socials && (
                      <div className="flex items-center gap-3 pt-2">
                        {testimonial.socials.linkedin && (
                          <Link href={testimonial.socials.linkedin} target="_blank">
                            <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors hover:scale-110" />
                          </Link>
                        )}
                        {testimonial.socials.twitter && (
                          <Link href={testimonial.socials.twitter} target="_blank">
                            <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors hover:scale-110" />
                          </Link>
                        )}
                      </div>
                    )}
                  </CardFooter>
                </Card>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
