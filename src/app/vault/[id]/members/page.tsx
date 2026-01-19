"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Shield, UserPlus, ShieldAlert, Check } from "lucide-react";

export default function MembersPage() {
    const members = [
        { name: "You", role: "Owner", image: "https://github.com/shadcn.png", status: "Active" },
        { name: "Sarah", role: "Admin", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop", status: "Active" },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold tracking-tight">Vault Members</h1>
                    <p className="text-muted-foreground">Manage who has access to these memories.</p>
                </div>
                <Button className="shadow-lg shadow-amber-900/20">
                    <UserPlus className="w-4 h-4 mr-2" /> Invite Member
                </Button>
            </div>

            <div className="space-y-6">
                <Card className="bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle>Active Members</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {members.map((member) => (
                            <div key={member.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{member.name}</p>
                                        <p className="text-xs text-muted-foreground">{member.role}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Encrypted Access
                                    </span>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="border-amber-500/30 bg-amber-500/5">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-amber-500 mb-2">
                            <ShieldAlert className="w-5 h-5" />
                            <h3 className="font-bold">Vault Recovery</h3>
                        </div>
                        <CardTitle className="text-lg">M-of-N Social Recovery</CardTitle>
                        <CardDescription>
                            This vault requires <strong>2 of 2</strong> members to approve a recovery request if the master password is lost.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden">
                            <div className="bg-amber-500 w-full h-full" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 text-right">Current Security Level: Maximum</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
