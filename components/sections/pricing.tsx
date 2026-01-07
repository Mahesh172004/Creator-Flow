import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: "$999",
        description: "Perfect for growing channels.",
        features: [
            "4 Videos per month",
            "Basic Thumbnails",
            "Unlimited Revisions",
            "Slack Support"
        ],
        cta: "Get Started",
        popular: false,
    },
    {
        name: "Professional",
        price: "$2,499",
        description: "For serious content creators.",
        features: [
            "8 Videos per month",
            "Premium Thumbnails",
            "Script & SEO Optimization",
            "Dedicated Manager",
            "Raw Footage Backup"
        ],
        cta: "Join Pro",
        popular: true,
    },
    {
        name: "Empire",
        price: "Custom",
        description: "Full-service media production.",
        features: [
            "Daily Content Production",
            "Short-form Repurposing",
            "Brand Deal Management",
            "24/7 Priority Support",
            "Strategy Consulting"
        ],
        cta: "Contact Us",
        popular: false,
    },
];

export function Pricing() {
    return (
        <section id="pricing" className="py-24 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full -z-10" />

            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h2>
                    <p className="text-zinc-400 text-lg">Invest in your content quality and watch your channel grow.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                    {plans.map((plan, index) => (
                        <Card
                            key={index}
                            className={`relative border-zinc-800 bg-zinc-900/40 backdrop-blur-sm ${plan.popular ? 'border-primary shadow-2xl shadow-primary/20 scale-105 z-10' : ''}`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-white">
                                    Most Popular
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                                <CardDescription>{plan.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-4xl font-bold mb-6">
                                    {plan.price}<span className="text-lg text-zinc-500 font-normal">/mo</span>
                                </div>
                                <ul className="space-y-3">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                                            <Check className="w-4 h-4 text-primary" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button
                                    className="w-full"
                                    variant={plan.popular ? "premium" : "outline"}
                                    size="lg"
                                >
                                    {plan.cta}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
