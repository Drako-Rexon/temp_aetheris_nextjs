import { CheckCircle2, Users, Palette, TestTube2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const advantages = [
    { icon: <Users className="h-6 w-6" />, title: 'User-Centric Approach', description: 'Deep empathy for your users results in products they naturally love to use.' },
    { icon: <Palette className="h-6 w-6" />, title: 'Aesthetic & Functional', description: 'We create visually stunning designs that are also intuitive and accessible.' },
    { icon: <TestTube2 className="h-6 w-6" />, title: 'Data-Driven Decisions', description: 'User testing and feedback guide our design choices for optimal results.' },
]

const processSteps = [
    { title: 'User Research & Personas', details: 'Deeply understanding your users needs, behaviors, and pain points.' },
    { title: 'Wireframing & Prototyping', details: 'Creating low and high-fidelity prototypes to visualize the user flow.' },
    { title: 'Visual Design & Branding', details: 'Applying your brand identity to create a stunning and cohesive visual language.' },
    { title: 'Usability Testing', details: 'Gathering feedback from real users to refine and perfect the interface.' },
    { title: 'Design System Handoff', details: 'Providing developers with a comprehensive design system for pixel-perfect implementation.' },
]

export default function UiUxDesignSection() {
    return (
        <section id="ui-ux-design" className="py-16 sm:py-20 bg-secondary/50 dark:bg-card/50">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">UI/UX Design</h2>
                    <p className="mt-4 text-muted-foreground md:text-xl">
                       Our design philosophy is centered on creating intuitive, engaging, and accessible user experiences.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <div>
                        <h3 className="text-2xl font-bold mb-6">Our Process</h3>
                        <ul className="space-y-4">
                            {processSteps.map((step) => (
                                <li key={step.title} className="flex gap-4">
                                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                                    <div>
                                        <h4 className="font-semibold">{step.title}</h4>
                                        <p className="text-muted-foreground">{step.details}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-6">Our Advantage</h3>
                        <div className="space-y-4">
                        {advantages.map((advantage) => (
                            <Card key={advantage.title}>
                                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        {advantage.icon}
                                    </div>
                                    <CardTitle className="text-lg">{advantage.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{advantage.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
