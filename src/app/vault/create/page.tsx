"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Shield, Users, Sparkles, CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function CreateVaultPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    const [formData, setFormData] = useState({
        name: "",
        members: "",
        passphrase: "",
    });

    const nextStep = () => {
        if (step < totalSteps) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const finish = () => {
        router.push("/vault/vault-new");
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center">
            <Navbar />

            <div className="flex-1 w-full max-w-2xl px-4 py-32 flex flex-col justify-center">
                {/* Progress Bar */}
                <div className="flex items-center gap-2 mb-12">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-500",
                            step >= i ? "bg-amber-500" : "bg-white/10"
                        )} />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <StepWrapper key="step1" title="Name your Vault" description="Give a name to this shared space. Something memorable." icon={<Sparkles className="w-6 h-6 text-amber-400" />}>
                            <div className="space-y-4">
                                <Input
                                    placeholder="e.g. Paris Trip, Our Story, The Fam"
                                    className="text-lg h-14"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    autoFocus
                                />
                            </div>
                        </StepWrapper>
                    )}

                    {step === 2 && (
                        <StepWrapper key="step2" title="Add Members" description="Only these people will be able to decrypt memories." icon={<Users className="w-6 h-6 text-rose-400" />}>
                            <div className="space-y-4">
                                <Input
                                    placeholder="Email addresses (comma separated)"
                                    className="h-14"
                                    value={formData.members}
                                    onChange={e => setFormData({ ...formData, members: e.target.value })}
                                />
                                <p className="text-xs text-muted-foreground">Each member will receive a secure invitation key.</p>
                            </div>
                        </StepWrapper>
                    )}

                    {step === 3 && (
                        <StepWrapper key="step3" title="Set Security" description="Create a master passphrase for this specific vault." icon={<Shield className="w-6 h-6 text-emerald-400" />}>
                            <div className="space-y-4">
                                <Input
                                    type="password"
                                    placeholder="Create Vault Passphrase"
                                    className="h-14 tracking-widest"
                                    value={formData.passphrase}
                                    onChange={e => setFormData({ ...formData, passphrase: e.target.value })}
                                />
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-amber-200/80">
                                    <Lock className="w-4 h-4" />
                                    <p>This passphrase is never stored on our servers. Don&apos;t lose it.</p>
                                </div>
                            </div>
                        </StepWrapper>
                    )}

                    {step === 4 && (
                        <StepWrapper key="step4" title="Ready to Create" description="Your vault is ready to be encrypted and deployed." icon={<CheckCircle2 className="w-6 h-6 text-blue-400" />}>
                            <div className="space-y-4 text-center py-4">
                                <div className="text-xl font-serif font-bold text-white mb-2">{formData.name}</div>
                                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                                    <span>{formData.members.split(",").length || 0} Members Invited</span>
                                    <span>End-to-End Encrypted</span>
                                </div>
                            </div>
                        </StepWrapper>
                    )}
                </AnimatePresence>

                <div className="flex items-center justify-between mt-8">
                    <Button variant="ghost" onClick={prevStep} disabled={step === 1} className="gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Button>

                    {step < totalSteps ? (
                        <Button onClick={nextStep} disabled={step === 1 && !formData.name} className="gap-2 bg-gradient-to-r from-amber-500 to-rose-600 border-0">
                            Next Step <ArrowRight className="w-4 h-4" />
                        </Button>
                    ) : (
                        <Button onClick={finish} className="gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 border-0 text-white shadow-lg shadow-emerald-900/20">
                            Create Secure Vault
                        </Button>
                    )}
                </div>

            </div>
        </div>
    );
}

function StepWrapper({ children, title, description, icon }: { children: React.ReactNode, title: string, description: string, icon: React.ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
        >
            <Card className="border-0 bg-transparent shadow-none">
                <CardHeader className="px-0 pb-8 text-center">
                    <div className="w-12 h-12 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 backdrop-blur-md">
                        {icon}
                    </div>
                    <CardTitle className="text-4xl font-serif font-bold mb-2">{title}</CardTitle>
                    <CardDescription className="text-lg">{description}</CardDescription>
                </CardHeader>
                <CardContent className="px-0">
                    {children}
                </CardContent>
            </Card>
        </motion.div>
    )
}
