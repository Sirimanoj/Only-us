"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/dashboard");
    };

    return (
        <div className="space-y-6 text-center">
            <Link href="/" className="inline-flex items-center gap-2 mb-8 hover:opacity-80 transition-opacity">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 shadow-lg shadow-rose-900/20">
                    <Lock className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-serif font-bold tracking-tight text-white">
                    OnlyUs
                </span>
            </Link>

            <Card className="border-white/10 bg-white/5 backdrop-blur-xl text-left">
                <CardHeader>
                    <CardTitle>Create a Vault</CardTitle>
                    <CardDescription>Start by creating your account. You&apos;ll set up your vault next.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-muted-foreground ml-1">Full Name</label>
                            <Input placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-muted-foreground ml-1">Email</label>
                            <Input type="email" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-muted-foreground ml-1">Password</label>
                            <Input type="password" placeholder="••••••••" />
                        </div>

                        <Button className="w-full bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700">
                            Create Account
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <div className="text-sm text-muted-foreground">
                Already have a vault?{" "}
                <Link href="/auth/login" className="text-amber-400 hover:underline">
                    Sign in
                </Link>
            </div>
        </div>
    );
}
