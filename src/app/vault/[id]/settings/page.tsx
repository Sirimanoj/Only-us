"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Shield, Eye, Lock, Smartphone } from "lucide-react";

export default function SettingsPage() {
    const [coupleMode, setCoupleMode] = useState(true);

    return (
        <div className="max-w-2xl mx-auto px-4 py-8 pb-32">
            <h1 className="text-3xl font-serif font-bold tracking-tight mb-8">Vault Settings</h1>

            <div className="space-y-6">
                <Card className="bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-amber-400" />
                            Security & Privacy
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <div className="font-medium text-white">Couple Mode</div>
                                <div className="text-sm text-muted-foreground">Screenshots are blocked and watermarked.</div>
                            </div>
                            <Switch checked={coupleMode} onCheckedChange={setCoupleMode} />
                        </div>
                        <div className="h-px bg-white/5" />
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <div className="font-medium text-white">Biometric Required</div>
                                <div className="text-sm text-muted-foreground">require FaceID/TouchID to open app.</div>
                            </div>
                            <Switch checked={true} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Eye className="w-5 h-5 text-blue-400" />
                            View Options
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <div className="font-medium text-white">Dark Mode Only</div>
                                <div className="text-sm text-muted-foreground">Enforce cinematic dark theme.</div>
                            </div>
                            <Switch checked={true} disabled />
                        </div>
                    </CardContent>
                </Card>

                <div className="pt-8">
                    <Button variant="destructive" className="w-full">
                        Delete Vault & Destroy Keys
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mt-4">
                        This action cannot be undone. All encrypted data will be permanently inaccessible.
                    </p>
                </div>
            </div>
        </div>
    );
}
