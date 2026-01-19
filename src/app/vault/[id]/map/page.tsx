"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Navigation } from "lucide-react";

export default function MapPage() {
    return (
        <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden bg-slate-900">
            {/* Simulated Map Background */}
            <div
                className="absolute inset-0 opacity-50 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/2.2945,48.8584,12,0/1200x800@2x?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGloM2p3bWgwMDF6M2RwZzF5b2F5b2F5In0.example')]"
                style={{
                    backgroundImage: "radial-gradient(circle at center, #1e1e2e 0%, #000 100%)",
                    backgroundSize: "cover"
                }}
            >
                {/* Placeholder Grid to simulate map since we don't have a real API key in this demo */}
                <div className="absolute inset-0"
                    style={{
                        backgroundImage: "linear-gradient(#ffffff05 1px, transparent 1px), linear-gradient(90deg, #ffffff05 1px, transparent 1px)",
                        backgroundSize: "40px 40px"
                    }}
                />
            </div>

            {/* Map Content Layer */}
            <div className="absolute inset-0 z-10 p-8">
                {/* Mock Pins */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group cursor-pointer hover:z-50">
                    <div className="relative">
                        <div className="w-4 h-4 rounded-full bg-rose-500 animate-ping absolute inset-0 opacity-50" />
                        <div className="w-12 h-12 rounded-full border-2 border-white bg-black/50 overflow-hidden shadow-xl relative z-10 transition-transform duration-300 group-hover:scale-125">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop"
                                alt="Paris"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <Card className="px-3 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                        <p className="text-xs font-medium text-white whitespace-nowrap">Paris Trip • 24 Memories</p>
                    </Card>
                </div>

                <div className="absolute top-1/3 left-1/3 flex flex-col items-center gap-2 group cursor-pointer hover:z-50">
                    <MapPin className="w-8 h-8 text-amber-400 drop-shadow-glow" />
                </div>
            </div>

            {/* Map Controls */}
            <div className="absolute bottom-8 right-8 flex flex-col gap-2">
                <Button size="icon" variant="secondary" className="rounded-full shadow-xl">
                    <Navigation className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
