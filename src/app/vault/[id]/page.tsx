"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { use } from "react";

export default function VaultPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();

    // For now, redirect to timeline as the default view
    useEffect(() => {
        router.push(`/vault/${id}/timeline`);
    }, [router, id]);

    return (
        <div className="flex items-center justify-center min-h-[50vh]">
            <p className="text-muted-foreground animate-pulse">Loading vault memories...</p>
        </div>
    );
}
