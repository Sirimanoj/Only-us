"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Map, PlayCircle, Settings, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default async function VaultLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}) {
    const pathname = usePathname();
    const { id } = await params;
    const vaultId = id;

    const navItems = [
        { name: "Timeline", href: `/vault/${vaultId}/timeline`, icon: <Clock className="w-4 h-4" /> },
        { name: "Map", href: `/vault/${vaultId}/map`, icon: <Map className="w-4 h-4" /> },
        { name: "Stories", href: `/vault/${vaultId}/stories`, icon: <PlayCircle className="w-4 h-4" /> },
        { name: "Members", href: `/vault/${vaultId}/members`, icon: <Users className="w-4 h-4" /> },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Top Navigation Bar specific to Vault */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="text-muted-foreground hover:text-white transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div className="h-4 w-px bg-white/10" />
                        <h1 className="font-serif font-bold text-lg tracking-wide text-gradient">Paris 2024</h1>
                    </div>

                    <div className="flex items-center gap-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.name} href={item.href}>
                                    <Button
                                        variant={isActive ? "secondary" : "ghost"}
                                        size="sm"
                                        className={cn("gap-2 text-xs", isActive && "bg-white/10 text-white")}
                                    >
                                        {item.icon}
                                        <span className="hidden sm:inline">{item.name}</span>
                                    </Button>
                                </Link>
                            )
                        })}
                        <div className="h-4 w-px bg-white/10 mx-2" />
                        <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
                            <Settings className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </nav>

            <main className="pt-16 min-h-screen">
                {children}
            </main>
        </div>
    );
}
