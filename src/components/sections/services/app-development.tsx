import { CheckCircle2, Smartphone, Layers, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const advantages = [
    { icon: <Smartphone className="h-6 w-6" />, title: 'Cross-Platform Compatibility', description: 'We build apps for both iOS and Android from a single codebase, saving you time and money.' },
    { icon: <Layers className="h-6 w-6" />, title: 'Scalable Architecture', description: 'Our apps are built on a solid foundation, ready to scale as your user base grows.' },
    { icon: <ShieldCheck className="h-6 w-6" />, title: 'Secure & Performant', description: 'We prioritize security and performance to deliver a reliable and fast user experience.' },
]

const processSteps = [
    { title: 'Product Strategy', details: 'Defining your app’s goals, target audience, and feature set to ensure market fit.' },
    { title: 'UI/UX Design', details: 'Creating intuitive and beautiful interfaces that provide an exceptional user experience.' },
    { title: 'Agile Development', details: 'Building your app in iterative sprints with continuous feedback and transparency.' },
    { title: 'Rigorous Testing', details: 'Comprehensive testing on multiple devices to ensure a bug-free and stable application.' },
    { title: 'App Store Deployment', details: 'Managing the entire submission process for the Apple App Store and Google Play Store.' },
]

export default function AppDevelopmentSection() {
    return (
        <section id="app-development" className="py-16 sm:py-20 bg-secondary/50 dark:bg-card/50">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">App Development</h2>
                    <p className="mt-4 text-muted-foreground md:text-xl">
                        From idea to launch, we build exceptional mobile apps for iOS and Android.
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
