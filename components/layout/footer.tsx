import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border bg-black/40 backdrop-blur-xl">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <span className="font-bold text-lg">CreatorSaaS</span>
                        </Link>
                        <p className="text-sm text-zinc-400 max-w-xs">
                            Empowering the world&apos;s best creators with premium editing and management services.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li><Link href="#" className="hover:text-primary">Video Editing</Link></li>
                            <li><Link href="#" className="hover:text-primary">Script Writing</Link></li>
                            <li><Link href="#" className="hover:text-primary">Thumbnail Design</Link></li>
                            <li><Link href="#" className="hover:text-primary">Channel Management</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li><Link href="#" className="hover:text-primary">About</Link></li>
                            <li><Link href="#" className="hover:text-primary">Careers</Link></li>
                            <li><Link href="#" className="hover:text-primary">Legal</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li><Link href="#" className="hover:text-primary">Twitter / X</Link></li>
                            <li><Link href="#" className="hover:text-primary">Instagram</Link></li>
                            <li><Link href="#" className="hover:text-primary">Discord</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/5 mt-12 pt-8 text-center text-sm text-zinc-500">
                    © {new Date().getFullYear()} CreatorSaaS. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
