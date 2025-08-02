import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'We build robust, scalable, and secure web applications tailored to your business needs. From marketing sites to complex enterprise platforms, our code is clean, efficient, and future-proof.',
    process: [
      { title: 'Discovery & Planning', details: 'Understanding your goals, target audience, and technical requirements.' },
      { title: 'Architecture & Design', details: 'Planning the technical stack, database structure, and system architecture.' },
      { title: 'Agile Development Sprints', details: 'Iterative development cycles with regular demos and feedback sessions.' },
      { title: 'Testing & QA', details: 'Rigorous testing to ensure a bug-free, high-performance application.' },
      { title: 'Deployment & Maintenance', details: 'Seamless deployment to the cloud and ongoing support to ensure uptime.' },
    ],
  },
  {
    title: 'UI/UX Design',
    description: 'Our design philosophy is centered on creating intuitive, engaging, and accessible user experiences. We blend aesthetics with usability to craft interfaces that users love.',
    process: [
      { title: 'User Research & Personas', details: 'Deeply understanding your users needs, behaviors, and pain points.' },
      { title: 'Wireframing & Prototyping', details: 'Creating low and high-fidelity prototypes to visualize the user flow.' },
      { title: 'Visual Design & Branding', details: 'Applying your brand identity to create a stunning and cohesive visual language.' },
      { title: 'Usability Testing', details: 'Gathering feedback from real users to refine and perfect the interface.' },
      { title: 'Design System Handoff', details: 'Providing developers with a comprehensive design system for pixel-perfect implementation.' },
    ],
  },
  {
    title: 'Brand Strategy',
    description: 'A strong brand is more than a logo. We help you define your mission, voice, and market position to build a memorable brand that resonates with your audience.',
    process: [
      { title: 'Brand Workshop', details: 'Collaborative sessions to define your brand’s core values, mission, and vision.' },
      { title: 'Market & Competitor Analysis', details: 'Identifying opportunities and positioning your brand for success.' },
      { title: 'Brand Identity Design', details: 'Crafting your logo, color palette, typography, and visual guidelines.' },
      { title: 'Messaging & Tone of Voice', details: 'Developing a consistent and compelling brand voice across all channels.' },
      { title: 'Brand Guideline Creation', details: 'A comprehensive document to ensure brand consistency.' },
    ],
  },
  {
    title: 'Agile Consulting',
    description: 'We help you embrace agile methodologies to improve team collaboration, accelerate delivery, and respond effectively to change. We focus on practical implementation, not just theory.',
    process: [
      { title: 'Process Assessment', details: 'Evaluating your current workflows to identify bottlenecks and areas for improvement.' },
      { title: 'Methodology Tailoring', details: 'Adapting agile frameworks like Scrum or Kanban to fit your team’s unique context.' },
      { title: 'Team Coaching & Training', details: 'Equipping your team with the skills and mindset for agile success.' },
      { title: 'Tooling & Integration', details: 'Implementing and configuring tools like Jira or Trello to support your agile process.' },
      { title: 'Continuous Improvement', details: 'Establishing practices for retrospectives and ongoing process refinement.' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">Our Services</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              A detailed look at how we can help you achieve digital excellence.
            </p>
          </div>

          <div className="mt-16 space-y-12">
            {services.map((service) => (
              <div key={service.title}>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{service.title}</h2>
                <p className="mt-4 text-muted-foreground">{service.description}</p>
                <Accordion type="single" collapsible className="mt-6 w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-lg font-semibold">Our Process</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-4 p-4">
                        {service.process.map((step) => (
                           <li key={step.title} className="flex gap-4">
                             <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                             <div>
                               <h4 className="font-semibold">{step.title}</h4>
                               <p className="text-muted-foreground">{step.details}</p>
                             </div>
                           </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
