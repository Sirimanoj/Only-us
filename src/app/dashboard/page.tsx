"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Users, ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
    const vaults = [
        {
            id: "vault-1",
            name: "Paris 2024",
            members: 2,
            lastUpdate: "2h ago",
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
        },
        {
            id: "vault-2",
            name: "Family Memories",
            members: 5,
            lastUpdate: "1d ago",
            image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop",
        },
        {
            id: "vault-3",
            name: "Us ❤️",
            members: 2,
            lastUpdate: "Just now",
            image: "https://images.unsplash.com/photo-1516589178581-a8db879134b0?q=80&w=2070&auto=format&fit=crop",
        },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 py-8 pt-24">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-serif font-bold tracking-tight">Your Vaults</h1>
                        <p className="text-muted-foreground">Encrypted spaces for your shared memories.</p>
                    </div>
                    <Link href="/vault/create">
                        <Button className="shadow-lg shadow-amber-900/20">
                            <Plus className="w-4 h-4 mr-2" /> New Vault
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Link href="/vault/create">
                        <Card className="h-full border-dashed border-white/20 bg-white/5 hover:bg-white/10 transition-colors flex flex-col items-center justify-center cursor-pointer min-h-[300px] border-2">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                <Plus className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium">Create New Vault</h3>
                        </Card>
                    </Link>

                    {vaults.map((vault, index) => (
                        <motion.div
                            key={vault.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/vault/${vault.id}`}>
                                <Card className="h-full group overflow-hidden border-white/10 hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-900/20 relative">
                                    {/* Background Image with Overlay */}
                                    <div className="absolute inset-0 z-0">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                                        <div
                                            className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: `url(${vault.image})` }}
                                        />
                                    </div>

                                    <CardContent className="relative z-20 h-full flex flex-col justify-end min-h-[300px] p-6">
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs text-amber-200">
                                                    <Lock className="w-3 h-3" /> Encrypted
                                                </div>
                                                <span className="text-xs text-gray-300 font-medium">{vault.lastUpdate}</span>
                                            </div>

                                            <h3 className="text-2xl font-serif font-bold text-white group-hover:text-amber-200 transition-colors">{vault.name}</h3>

                                            <div className="flex items-center justify-between pt-2">
                                                <div className="flex items-center text-sm text-gray-300">
                                                    <Users className="w-4 h-4 mr-1.5" />
                                                    {vault.members} Members
                                                </div>
                                                <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-colors">
                                                    <ArrowRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
}
