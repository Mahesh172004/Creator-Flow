import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full -z-10" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full -z-10" />

            <div className="container mx-auto px-4 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 mb-8 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                    Accepting new elite creators
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
                    Scale your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 animate-gradient-x">
                        Creative Empire
                    </span>
                </h1>

                <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Premium video editing, scriptwriting, and management for creators who demand perfection. Focus on creating, we handle the rest.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/signup">
                        <Button size="lg" variant="premium" className="h-14 px-8 text-lg rounded-full">
                            Start Scaling Now <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                    <Link href="#work">
                        <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-zinc-700 hover:bg-zinc-800">
                            <Play className="mr-2 w-5 h-5 fill-current" /> View Our Work
                        </Button>
                    </Link>
                </div>

                {/* Social Proof / Trusted By */}
                <div className="mt-20 pt-10 border-t border-white/5">
                    <p className="text-sm text-zinc-500 mb-6 uppercase tracking-widest font-medium">Trusted by creators with 10M+ combined subs</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Mock Logos - Replace with Generate Image assets if needed, using text for now */}
                        <span className="text-xl font-bold text-white">YOUTUBE</span>
                        <span className="text-xl font-bold text-white">TWITCH</span>
                        <span className="text-xl font-bold text-white">TIKTOK</span>
                        <span className="text-xl font-bold text-white">INSTAGRAM</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
