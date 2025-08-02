import { highlightRelevantTestimonials } from '@/ai/flows/highlight-relevant-testimonials';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

const allTestimonials = [
  "OrbiQ's web development team is second to none. They built a scalable and performant site that has significantly boosted our online presence.",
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

export default async function Testimonials() {
  const { relevantTestimonials } = await highlightRelevantTestimonials({
    testimonials: allTestimonials,
    services: keyServices,
  });

  const testimonialDetails = [
    {
      name: 'Alex Johnson',
      title: 'CEO, Tech Innovators',
      avatar: 'https://placehold.co/100x100.png',
      hint: 'man portrait',
      quote: relevantTestimonials[0] || allTestimonials[0],
    },
    {
      name: 'Samantha Lee',
      title: 'Marketing Director, Creative Co.',
      avatar: 'https://placehold.co/100x100.png',
      hint: 'woman portrait',
      quote: relevantTestimonials[1] || allTestimonials[1],
    },
    {
      name: 'David Chen',
      title: 'Product Manager, Future Solutions',
      avatar: 'https://placehold.co/100x100.png',
      hint: 'asian man',
      quote: relevantTestimonials[2] || allTestimonials[5],
    },
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
          Real stories from businesses we've helped transform.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonialDetails.map((testimonial, index) => (
          <Card key={index} className="flex flex-col justify-between border-2 border-transparent transition-all hover:border-primary/50 hover:shadow-lg dark:bg-card">
            <CardContent className="p-6">
              <Quote className="mb-4 h-8 w-8 text-primary" />
              <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
            </CardContent>
            <div className="flex items-center gap-4 bg-secondary/30 p-6 dark:bg-white/5">
              <Avatar>
                <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
