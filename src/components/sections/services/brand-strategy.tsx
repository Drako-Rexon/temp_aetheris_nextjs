import { CheckCircle2, Target, Mic, PenTool } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const advantages = [
    { icon: <Target className="h-6 w-6" />, title: 'Market Differentiation', description: 'We help you stand out from the competition with a unique brand identity.' },
    { icon: <Mic className="h-6 w-6" />, title: 'Consistent Messaging', description: 'A strong brand voice ensures a cohesive experience across all touchpoints.' },
    { icon: <PenTool className="h-6 w-6" />, title: 'Memorable Identity', description: 'We design a lasting brand that resonates with your target audience.' },
]

const processSteps = [
    { title: 'Brand Workshop', details: 'Collaborative sessions to define your brand’s core values, mission, and vision.' },
    { title: 'Market & Competitor Analysis', details: 'Identifying opportunities and positioning your brand for success.' },
    { title: 'Brand Identity Design', details: 'Crafting your logo, color palette, typography, and visual guidelines.' },
    { title: 'Messaging & Tone of Voice', details: 'Developing a consistent and compelling brand voice across all channels.' },
    { title: 'Brand Guideline Creation', details: 'A comprehensive document to ensure brand consistency.' },
]

export default function BrandStrategySection() {
    return (
        <section id="brand-strategy" className="py-16 sm:py-20">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Brand Strategy</h2>
                    <p className="mt-4 text-muted-foreground md:text-xl">
                        A strong brand is more than a logo. We build memorable brands that resonate.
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
