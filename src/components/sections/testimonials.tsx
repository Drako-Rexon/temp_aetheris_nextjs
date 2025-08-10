import * as React from 'react';
import { highlightRelevantTestimonials } from '@/ai/flows/highlight-relevant-testimonials';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote, Linkedin, Twitter, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import shubham from '../../../public/images/shubham.jpg';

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

const keyServices = ['Web Development', 'UI/UX Design', 'Brand Strategy', 'App Development'];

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


export default async function Testimonials() {

  const { relevantTestimonials } = await highlightRelevantTestimonials({
    testimonials: allTestimonials,
    services: keyServices,
  });

  const testimonials: Testimonial[] = [
    {
      type: 'text',
      name: 'Shubham Mishra',
      title: 'Founder, White Heaven Entertainment & Monkey Madness Pvt Ltd',
      avatar: shubham.src,
      hint: 'man portrait',
      quote: relevantTestimonials[0] || allTestimonials[0],
      socials: {
        linkedin: 'https://www.linkedin.com/in/shubhammishra/',
      },
    },
    // {
    //   type: 'video',
    //   name: 'Samantha Lee',
    //   title: 'Marketing Director, Creative Co.',
    //   avatar: 'https://placehold.co/150x150.png',
    //   hint: 'woman portrait',
    //   quote: "OrbiQ's video production team brought our brand story to life in a way we never thought possible. Exceptional work!",
    //   videoUrl: 'https://placehold.co/1280x720.mp4',
    //   videoThumbnail: 'https://placehold.co/600x400.png',
    //   socials: {
    //     linkedin: '#',
    //   },
    // },
    // {
    //   type: 'text',
    //   name: 'David Chen',
    //   title: 'Product Manager, Future Solutions',
    //   avatar: 'https://placehold.co/150x150.png',
    //   hint: 'asian man',
    //   quote: relevantTestimonials[2] || allTestimonials[5],
    //   socials: {
    //     twitter: '#',
    //   },
    // },
  ];

  // React.useEffect(() => {
  //   getTestimonials().then(setTestimonials);
  // }, []);

  return (
    <div className="container mx-auto px-4">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
          Real stories from businesses we've helped transform.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl dark:bg-card">
            {testimonial.type === 'video' ? (
              <a href={testimonial.videoUrl} target="_blank" rel="noopener noreferrer" className="relative group">
                <img src={testimonial.videoThumbnail} alt={`Video testimonial from ${testimonial.name}`} className="w-full h-auto object-cover" data-ai-hint="video thumbnail" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="h-16 w-16 text-white" />
                </div>
              </a>
            ) : (
              <CardContent className="p-6 text-center">
                <Quote className="mb-4 h-8 w-8 text-primary mx-auto" />
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
              </CardContent>
            )}
            <CardFooter className="mt-auto flex flex-col items-center gap-4 bg-secondary/30 p-6 dark:bg-white/5">
              <Avatar className="w-24 h-24 border-4 border-background shadow-md">
                <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <p className="text-xl font-bold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
              </div>
              {testimonial.socials && (
                <div className="flex items-center gap-2">
                  {testimonial.socials.linkedin && (
                    <Link href={testimonial.socials.linkedin} target="_blank">
                      <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    </Link>
                  )}
                  {testimonial.socials.twitter && (
                    <Link href={testimonial.socials.twitter} target="_blank">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" className="fill-current text-muted-foreground hover:text-primary transition-colors">
                        <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.602.75Zm-.81 12.95h1.237L3.896 1.83H2.6l9.19 11.87Z" />
                      </svg>
                    </Link>
                  )}
                </div>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
