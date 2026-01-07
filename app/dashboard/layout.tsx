"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, FileVideo, CreditCard, Settings, LogOut, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: FileVideo, label: "My Content", href: "/dashboard/content" },
    { icon: CreditCard, label: "Billing", href: "/dashboard/billing" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar */}
            <aside className="hidden w-64 border-r border-border bg-card/50 md:flex flex-col">
                <div className="p-6 h-16 flex items-center border-b border-border/50">
                    <Link href="/" className="flex items-center gap-2 group">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <span className="font-bold text-lg">CreatorSaaS</span>
                    </Link>
                </div>
                <div className="flex-1 py-6 px-4 space-y-1">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        "w-full justify-start gap-3 mb-1",
                                        isActive ? "bg-primary/10 text-primary hover:bg-primary/15" : "text-zinc-400 hover:text-foreground"
                                    )}
                                >
                                    <item.icon className="w-5 h-5" />
                                    {item.label}
                                </Button>
                            </Link>
                        );
                    })}
                </div>
                <div className="p-4 border-t border-border/50">
                    <Link href="/login">
                        <Button variant="ghost" className="w-full justify-start gap-3 text-red-400 hover:text-red-300 hover:bg-red-950/20">
                            <LogOut className="w-5 h-5" />
                            Log out
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
