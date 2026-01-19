"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Upload, Lock, X, MapPin, Calendar, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

import { use } from "react";

export default function UploadPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isEncrypting, setIsEncrypting] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files?.[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleUpload = () => {
        setIsEncrypting(true);
        // Simulate encryption + upload
        setTimeout(() => {
            setIsEncrypting(false);
            router.push(`/vault/${id}/timeline`);
        }, 2500);
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8 h-[calc(100vh-64px)] flex flex-col">
            <h1 className="text-2xl font-serif font-bold mb-6">Add New Memory</h1>

            {/* Upload/Preview Area */}
            <div
                className={cn(
                    "relative flex-1 rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8 overflow-hidden",
                    isDragging ? "border-amber-500 bg-amber-500/10" : "border-white/10 bg-white/5",
                    file ? "border-solid border-transparent p-0" : ""
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <AnimatePresence>
                    {!file ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center space-y-4 pointer-events-none"
                        >
                            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto border border-white/10">
                                <Upload className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <div>
                                <p className="text-lg font-medium text-white">Drag & drop media here</p>
                                <p className="text-sm text-muted-foreground">or click to browse from device</p>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="relative w-full h-full group"
                        >
                            {/* Preview Image (using placeholder if not image type, simplified for demo) */}
                            <div className="w-full h-full bg-black/50 flex items-center justify-center">
                                {file.type.startsWith('image') ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-full object-contain" />
                                ) : (
                                    <div className="text-center">
                                        <p className="text-xl">{file.name}</p>
                                    </div>
                                )}
                            </div>

                            <Button
                                size="icon"
                                variant="destructive"
                                className="absolute top-4 right-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => setFile(null)}
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Invisible File Input Overlay */}
                {!file && (
                    <input
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => {
                            if (e.target.files?.[0]) setFile(e.target.files[0]);
                        }}
                    />
                )}
            </div>

            {/* Metadata Form */}
            <div className="mt-6 space-y-4">
                <Input placeholder="Write a caption..." className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 text-lg focus:ring-0 focus:border-amber-500 transition-colors placeholder:text-muted-foreground/50" />

                <div className="flex gap-4">
                    <Button variant="outline" className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 justify-start text-muted-foreground font-normal">
                        <MapPin className="w-4 h-4 mr-2" /> Add Location
                    </Button>
                    <Button variant="outline" className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 justify-start text-muted-foreground font-normal">
                        <Calendar className="w-4 h-4 mr-2" /> Add Date
                    </Button>
                </div>

                <Button
                    size="lg"
                    className="w-full mt-4 bg-gradient-to-r from-amber-500 to-rose-600 shadow-xl shadow-rose-900/20"
                    disabled={!file || isEncrypting}
                    onClick={handleUpload}
                >
                    {isEncrypting ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Encrypting & Uploading...
                        </>
                    ) : (
                        <>
                            <Lock className="w-4 h-4 mr-2" />
                            Encrypt & Save Memory
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
