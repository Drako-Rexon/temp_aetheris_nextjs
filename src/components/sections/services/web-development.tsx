import { CheckCircle2, Rocket, ShieldCheck, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const advantages = [
    { icon: <Rocket className="h-6 w-6" />, title: 'Future-Proof Scalability', description: 'We build applications that grow with your business, ensuring long-term viability.' },
    { icon: <ShieldCheck className="h-6 w-6" />, title: 'Robust Security', description: 'Security is at the core of our development, protecting your data and users.' },
    { icon: <Zap className="h-6 w-6" />, title: 'Optimized Performance', description: 'We write clean, efficient code to deliver lightning-fast user experiences.' },
]

const processSteps = [
    { title: 'Discovery & Planning', details: 'Understanding your goals, target audience, and technical requirements.' },
    { title: 'Architecture & Design', details: 'Planning the technical stack, database structure, and system architecture.' },
    { title: 'Agile Development Sprints', details: 'Iterative development cycles with regular demos and feedback sessions.' },
    { title: 'Testing & QA', details: 'Rigorous testing to ensure a bug-free, high-performance application.' },
    { title: 'Deployment & Maintenance', details: 'Seamless deployment to the cloud and ongoing support to ensure uptime.' },
]

export default function WebDevelopmentSection() {
    return (
        <section id="web-development" className="py-16 sm:py-20">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Web Development</h2>
                    <p className="mt-4 text-muted-foreground md:text-xl">
                        We build robust, scalable, and secure web applications tailored to your business needs.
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
