"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Shield, Lock } from "lucide-react";

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/50 border-b border-white/5"
        >
            <div className="flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 shadow-lg shadow-rose-900/20">
                        <Lock className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xl font-serif font-bold tracking-tight text-white">
                        OnlyUs
                    </span>
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/auth/login">
                    <Button variant="ghost" className="text-sm">
                        Sign In
                    </Button>
                </Link>
                <Link href="/auth/register">
                    <Button className="shadow-lg shadow-amber-900/20">
                        Create Vault
                    </Button>
                </Link>
            </div>
        </motion.nav>
    );
}
