import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Video, PenTool, TrendingUp, Users, Zap, Shield } from "lucide-react";

const features = [
    {
        title: "Premium Edition",
        description: "Cinematic 4K editing with advanced VFX, sound design, and color grading.",
        icon: Video,
    },
    {
        title: "Script Writing",
        description: "Engaging hooks and storytelling crafted by viral experts.",
        icon: PenTool,
    },
    {
        title: "Growth Strategy",
        description: "Data-driven analytics to maximize retention and click-through rates.",
        icon: TrendingUp,
    },
    {
        title: "Community Management",
        description: "We engage with your audience so you can build a loyal fanbase.",
        icon: Users,
    },
    {
        title: "Fast Turnaround",
        description: "48-hour delivery for most content formats. Never miss a trend.",
        icon: Zap,
    },
    {
        title: "Asset Protection",
        description: "Secure cloud storage and backups for all your raw footage.",
        icon: Shield,
    },
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-zinc-950/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything you need to <span className="text-primary">dominate</span></h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">We provide an end-to-end creative suite so you can focus on being the face of your brand.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} className="bg-zinc-900/50 border-zinc-800 hover:border-primary/50 transition-colors group">
                            <CardHeader>
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                    <feature.icon className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base text-zinc-400">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
