import { CheckCircle2, Lightbulb, TrendingUp, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const advantages = [
    { icon: <TrendingUp className="h-6 w-6" />, title: 'Accelerated Delivery', description: 'Streamline your workflows to get products to market faster.' },
    { icon: <Users className="h-6 w-6" />, title: 'Enhanced Collaboration', description: 'Foster a culture of teamwork and shared ownership for better outcomes.' },
    { icon: <Lightbulb className="h-6 w-6" />, title: 'Adaptive to Change', description: 'Build a resilient organization that can pivot quickly to meet new demands.' },
]

const processSteps = [
    { title: 'Process Assessment', details: 'Evaluating your current workflows to identify bottlenecks and areas for improvement.' },
    { title: 'Methodology Tailoring', details: 'Adapting agile frameworks like Scrum or Kanban to fit your team’s unique context.' },
    { title: 'Team Coaching & Training', details: 'Equipping your team with the skills and mindset for agile success.' },
    { title: 'Tooling & Integration', details: 'Implementing and configuring tools like Jira or Trello to support your agile process.' },
    { title: 'Continuous Improvement', details: 'Establishing practices for retrospectives and ongoing process refinement.' },
]

export default function AgileConsultingSection() {
    return (
        <section id="agile-consulting" className="py-16 sm:py-20 bg-secondary/50 dark:bg-card/50">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Agile Consulting</h2>
                    <p className="mt-4 text-muted-foreground md:text-xl">
                        We help you embrace agile methodologies to improve team collaboration and accelerate delivery.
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
