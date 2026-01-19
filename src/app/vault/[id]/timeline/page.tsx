"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, MoreHorizontal, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock Data
const memories = [
    {
        id: 1,
        type: "image",
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
        date: "October 14, 2024",
        location: "Eiffel Tower, Paris",
        caption: "The moment we finally arrived. The lights were breathtaking.",
        author: "Sarah",
        authorAvatar: "https://github.com/shadcn.png",
    },
    {
        id: 2,
        type: "image",
        url: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=2070&auto=format&fit=crop",
        date: "October 15, 2024",
        location: "Montmartre",
        caption: "Coffee and croissants at that little cafe we found.",
        author: "Mike",
        authorAvatar: "https://github.com/shadcn.png",
    },
    {
        id: 3,
        type: "image",
        url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop",
        date: "October 18, 2024",
        location: "Swiss Alps",
        caption: "A quiet weekend away from the city.",
        author: "Sarah",
        authorAvatar: "https://github.com/shadcn.png",
    },
];

export default function TimelinePage() {
    return (
        <div className="max-w-2xl mx-auto px-4 py-8 pb-32">
            {/* Add Memory FAB (Floating Action Button) */}
            <div className="fixed bottom-8 right-8 z-50">
                <Button size="lg" className="rounded-full h-14 w-14 shadow-2xl shadow-rose-900/40 bg-gradient-to-r from-amber-500 to-rose-600 border border-white/20">
                    <span className="text-2xl mb-1">+</span>
                </Button>
            </div>

            <div className="space-y-12">
                <div className="flex items-center gap-4 text-sm text-muted-foreground justify-center py-4">
                    <div className="h-px bg-white/10 flex-1 max-w-[100px]" />
                    <span>Latest Memories</span>
                    <div className="h-px bg-white/10 flex-1 max-w-[100px]" />
                </div>

                {memories.map((memory, index) => (
                    <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                        <Card className="overflow-hidden border-0 bg-transparent shadow-none group">
                            {/* Metadata Header */}
                            <div className="flex items-center justify-between px-2 mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white/10 overflow-hidden border border-white/10">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={memory.authorAvatar} alt={memory.author} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">{memory.author}</p>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> {memory.date}
                                        </p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white rounded-full">
                                    <MoreHorizontal className="w-4 h-4" />
                                </Button>
                            </div>

                            {/* Memory Visual */}
                            <div className="relative aspect-[4/5] md:aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-rose-900/10 border border-white/5 bg-black/40">
                                {/* Image */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={memory.url}
                                    alt={memory.caption}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Vignette Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                                {/* Location Badge on Image */}
                                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs text-white/90 flex items-center gap-1.5">
                                    <MapPin className="w-3 h-3 text-amber-400" />
                                    {memory.location}
                                </div>
                            </div>

                            {/* Caption Footer */}
                            <CardContent className="px-2 pt-4 pb-0">
                                <p className="text-lg text-white/90 font-serif leading-relaxed">
                                    {memory.caption}
                                </p>
                                <div className="flex items-center gap-4 mt-4">
                                    <Button variant="ghost" size="sm" className="px-0 hover:bg-transparent text-rose-400 hover:text-rose-300">
                                        <Heart className="w-5 h-5 mr-1.5 fill-rose-500/20" /> 12
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}

                <div className="flex items-center gap-4 text-sm text-muted-foreground justify-center py-12">
                    <span>You&apos;ve reached the beginning</span>
                </div>

            </div>
        </div>
    );
}
