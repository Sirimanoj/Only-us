"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { Lock, Map, Clock, ShieldCheck, Heart, Users } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center overflow-hidden relative">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full max-w-7xl px-4 pt-32 pb-20 flex flex-col items-center justify-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-amber-200/80 mb-4 backdrop-blur-sm">
            <ShieldCheck className="w-3 h-3" /> End-to-End Encrypted Memory Vault
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight leading-tight">
            A private place for the <span className="text-gradient">memories</span>{" "}
            only you share.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Create a secure, encrypted vault for your partner, group, or family.
            No ads, no tracking, just your moments, preserved forever.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/auth/register">
              <Button size="lg" className="rounded-full text-base px-8 h-14 shadow-xl shadow-rose-600/20">
                Create Your First Vault
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="rounded-full text-base px-8 h-14 bg-transparent border-white/10 hover:bg-white/5">
                Learn More
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-900/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-900/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      </section>

      {/* Features Section */}
      <section id="features" className="w-full max-w-7xl px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Lock className="w-6 h-6 text-amber-400" />}
            title="End-to-End Encryption"
            description="Your memories are encrypted with your personal passphrase. Even we can't see them."
            delay={0.2}
          />
          <FeatureCard
            icon={<Users className="w-6 h-6 text-rose-400" />}
            title="Group Vaults"
            description="Invite only the people you trust. Perfect for couples, families, and close friends."
            delay={0.3}
          />
          <FeatureCard
            icon={<Map className="w-6 h-6 text-blue-400" />}
            title="Map & Timeline"
            description="Visualize your journey together. See every memory on an interactive world map."
            delay={0.4}
          />
        </div>
      </section>

      {/* Cinematic Preview Section (Placeholder for now) */}
      <section className="w-full max-w-5xl px-4 pb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/40 group"
        >
          {/* Simulated UI inside the preview */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10 flex flex-col justify-end p-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/50 flex items-center justify-center">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400/20" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white">Paris Trip 2024</h3>
                <p className="text-sm text-gray-300 flex items-center gap-2"><Clock className="w-3 h-3" /> October 14th • <Map className="w-3 h-3" /> Eiffel Tower</p>
              </div>
            </div>
          </div>

          {/* Abstract blurred shapes to represent content */}
          <div className="absolute top-10 left-10 w-32 h-40 bg-gray-800 rounded-lg opacity-30 rotate-[-6deg]" />
          <div className="absolute top-8 left-20 w-40 h-56 bg-gray-700 rounded-lg opacity-40 rotate-[3deg] z-[1]" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=2058&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
        </motion.div>
      </section>

      <footer className="w-full border-t border-white/5 py-8 text-center text-sm text-muted-foreground">
        <p>&copy; 2026 OnlyUs. Private & Secure.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="h-full bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
        <CardHeader>
          <div className="mb-4">
            {icon}
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-base text-gray-400">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  )
}
