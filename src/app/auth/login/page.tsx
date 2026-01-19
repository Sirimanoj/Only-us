"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Fingerprint, Lock, KeyRound, Loader2, ScanFace } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [step, setStep] = useState<"biometric" | "passphrase">("biometric");
    const [isLoading, setIsLoading] = useState(false);
    const [passphrase, setPassphrase] = useState("");

    const handleBiometric = () => {
        setIsLoading(true);
        // Simulate biometric scan
        setTimeout(() => {
            setIsLoading(false);
            setStep("passphrase");
        }, 2000);
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate decryption
        setTimeout(() => {
            setIsLoading(false);
            router.push("/dashboard");
        }, 2000);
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

            <AnimatePresence mode="wait">
                {step === "biometric" ? (
                    <motion.div
                        key="biometric"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl">
                            <CardHeader>
                                <CardTitle>Welcome Back</CardTitle>
                                <CardDescription>Authenticate to access your memory vault.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div
                                    onClick={handleBiometric}
                                    className="w-24 h-24 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/10 hover:scale-105 transition-all duration-300 group relative overflow-hidden"
                                >
                                    {isLoading ? (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-full h-1 bg-amber-500/50 absolute top-0 animate-[scan_2s_linear_infinite]" />
                                            <ScanFace className="w-10 h-10 text-amber-400 animate-pulse" />
                                        </div>
                                    ) : (
                                        <Fingerprint className="w-10 h-10 text-muted-foreground group-hover:text-amber-400 transition-colors" />
                                    )}
                                </div>

                                <p className="text-sm text-muted-foreground">
                                    {isLoading ? "Scanning..." : "Tap to authenticate with Biometrics"}
                                </p>

                                <div className="pt-4 border-t border-white/5">
                                    <Button variant="ghost" className="w-full text-xs" onClick={() => setStep("passphrase")}>
                                        Use Passphrase instead
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div
                        key="passphrase"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl">
                            <CardHeader>
                                <CardTitle>Vault Passphrase</CardTitle>
                                <CardDescription>Enter your secret key to decrypt your memories.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="space-y-2 text-left">
                                        <Input
                                            type="password"
                                            placeholder="Enter your passphrase..."
                                            value={passphrase}
                                            onChange={(e) => setPassphrase(e.target.value)}
                                            className="text-center tracking-widest"
                                        />
                                    </div>

                                    <Button className="w-full" disabled={!passphrase || isLoading}>
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Decrypting Vault...
                                            </>
                                        ) : (
                                            <>
                                                <KeyRound className="mr-2 h-4 w-4" />
                                                Unlock Vault
                                            </>
                                        )}
                                    </Button>
                                    <div className="pt-2">
                                        <Button variant="ghost" className="w-full text-xs" onClick={() => setStep("biometric")}>
                                            Back to Biometric
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="text-sm text-muted-foreground">
                Don&apos;t have a vault yet?{" "}
                <Link href="/auth/register" className="text-amber-400 hover:underline">
                    Create one
                </Link>
            </div>
        </div>
    );
}
