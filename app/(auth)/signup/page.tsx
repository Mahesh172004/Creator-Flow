"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[100px] rounded-full -z-10" />

            <div className="absolute top-8 left-8">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-bold text-lg">CreatorSaaS</span>
                </Link>
            </div>

            <Card className="w-full max-w-md mx-4 glass-card border-white/10">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl mb-2">Create an account</CardTitle>
                    <CardDescription>Enter your email below to create your account</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Input placeholder="First name" className="bg-black/20 border-white/10" />
                            <Input placeholder="Last name" className="bg-black/20 border-white/10" />
                        </div>
                        <div>
                            <Input placeholder="Email" type="email" className="bg-black/20 border-white/10" />
                        </div>
                        <div>
                            <Input placeholder="Password" type="password" className="bg-black/20 border-white/10" />
                        </div>
                        <Button className="w-full" variant="premium">Sign Up</Button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        <span className="text-zinc-400">Or continue with</span>
                    </div>
                    <Button variant="outline" className="w-full mt-4 border-white/10 hover:bg-white/5">
                        Google
                    </Button>
                </CardContent>
                <CardFooter className="justify-center">
                    <p className="text-sm text-zinc-400">
                        Already have an account? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
