"use client";

import { useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Dynamic import for 3D modal
const ShoeScene = dynamic(
    () => import("@/components/3d/shoe-scene").then((mod) => mod.ShoeScene),
    { ssr: false }
);

type TryOnState = "select" | "upload" | "processing" | "result";
type ShoeOption = "red" | "pink";

const SHOE_OPTIONS = [
    { id: "red", name: "VISO Red Air", modelPath: "/3d/redNike.glb", color: "red", price: "$199.99" },
    { id: "pink", name: "VISO Pink Runner", modelPath: "/3d/pink.glb", color: "pink", price: "$189.99" },
];

export default function TryOnPage() {
    const [state, setState] = useState<TryOnState>("select");
    const [selectedShoe, setSelectedShoe] = useState<ShoeOption>("red");
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [show3DViewer, setShow3DViewer] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleShoeSelect = (shoeId: ShoeOption) => {
        setSelectedShoe(shoeId);
        setState("upload");
    };

    const handleFileUpload = useCallback(async (file: File) => {
        if (!file.type.startsWith("image/")) {
            setError("Please upload an image file");
            return;
        }

        // Convert to base64 for display and API
        const reader = new FileReader();
        reader.onload = async (e) => {
            const base64 = e.target?.result as string;
            setUploadedImage(base64);
            setState("processing");
            setError(null);

            try {
                // Call Gemini API
                const response = await fetch("/api/try-on", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        image: base64,
                        shoeModel: selectedShoe // Pass selected shoe
                    }),
                });

                if (!response.ok) {
                    throw new Error("Failed to process image");
                }

                const data = await response.json();
                setResultImage(data.resultImage);
                setState("result");
            } catch (err) {
                setError("Failed to process image. Please try again.");
                setState("upload");
            }
        };
        reader.readAsDataURL(file);
    }, [selectedShoe]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) handleFileUpload(file);
    }, [handleFileUpload]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
    }, []);

    const resetTryOn = () => {
        setState("select"); // Go back to selection
        setUploadedImage(null);
        setResultImage(null);
        setError(null);
        setShow3DViewer(false);
    };

    const currentShoeData = SHOE_OPTIONS.find(s => s.id === selectedShoe)!;

    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container-wide max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        <span className="text-white">Virtual</span>
                        <span className="text-gradient"> Try-On</span>
                    </h1>
                    <p className="text-lg text-white/60 max-w-xl mx-auto">
                        {state === "select"
                            ? "Select a sneaker style to try on."
                            : "Upload a photo of your feet and see how they look."}
                    </p>
                </div>

                {/* Main Content */}
                <div className="relative">

                    {/* 1. Selection State */}
                    {state === "select" && (
                        <div className="grid sm:grid-cols-2 gap-6">
                            {SHOE_OPTIONS.map((shoe) => (
                                <div
                                    key={shoe.id}
                                    onClick={() => handleShoeSelect(shoe.id as ShoeOption)}
                                    className="group relative aspect-[4/3] rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#8b5cf6] cursor-pointer transition-all overflow-hidden"
                                >
                                    {/* Placeholder for 3D Preview Image - using Color Block for now or Scene */}
                                    <div className={`absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50`} />

                                    {/* Simple visual representation */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className={cn(
                                            "w-32 h-32 rounded-full blur-3xl opacity-40 transition-opacity group-hover:opacity-60",
                                            shoe.color === "red" ? "bg-red-500" : "bg-pink-500"
                                        )} />
                                        {/* Render actual mini 3D model? No, might be too heavy. Just text/icon for now */}
                                        <span className="relative z-10 text-2xl font-bold text-white uppercase tracking-widest">
                                            {shoe.color} Model
                                        </span>
                                    </div>

                                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                        <h3 className="text-xl font-bold text-white">{shoe.name}</h3>
                                        <p className="text-white/60">{shoe.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* 2. Upload State */}
                    {state === "upload" && (
                        <div
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            onClick={() => fileInputRef.current?.click()}
                            className={cn(
                                "relative aspect-[4/3] rounded-3xl border-2 border-dashed cursor-pointer transition-all duration-300",
                                "bg-white/[0.02] hover:bg-white/[0.04]",
                                error ? "border-red-500/50" : "border-white/10 hover:border-[#8b5cf6]/50"
                            )}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) handleFileUpload(file);
                                }}
                                className="hidden"
                            />

                            <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                                <div className="text-sm text-white/40 mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                    Selected: {currentShoeData.name}
                                </div>

                                {/* Upload Icon */}
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#06b6d4]/20 flex items-center justify-center mb-6">
                                    <svg className="w-10 h-10 text-[#8b5cf6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>

                                <h3 className="text-xl font-semibold text-white mb-2">
                                    Upload Your Photo
                                </h3>
                                <p className="text-white/50 text-center mb-4">
                                    Drag and drop or click to browse
                                </p>

                                {error && (
                                    <p className="mt-4 text-red-400 text-sm">{error}</p>
                                )}

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setState("select");
                                    }}
                                    className="mt-6 text-sm text-white/40 hover:text-white underline"
                                >
                                    Change Sneaker
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 3. Processing State */}
                    {state === "processing" && (
                        <div className="aspect-[4/3] rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col items-center justify-center">
                            {uploadedImage && (
                                <div className="relative w-32 h-32 rounded-xl overflow-hidden mb-6 opacity-50">
                                    <Image
                                        src={uploadedImage}
                                        alt="Uploaded"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )}

                            <div className="relative w-16 h-16 mb-6">
                                <div className="absolute inset-0 rounded-full border-4 border-white/10" />
                                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#8b5cf6] animate-spin" />
                            </div>

                            <h3 className="text-xl font-semibold text-white mb-2">
                                Processing with AI...
                            </h3>
                            <p className="text-white/50">
                                Applying {currentShoeData.name} to your photo
                            </p>
                        </div>
                    )}

                    {/* 4. Result State */}
                    {state === "result" && resultImage && (
                        <div className="space-y-6">
                            {/* Result Image - Pure View (No Click to 3D) */}
                            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10">
                                <Image
                                    src={resultImage}
                                    alt="Try-on result"
                                    fill
                                    className="object-contain" // Changed to contain to see full image
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button variant="glow" size="xl" className="flex-1" onClick={() => setShow3DViewer(true)}>
                                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                                    </svg>
                                    View 3D Model
                                </Button>
                                <Button variant="secondary" size="xl" className="flex-1" onClick={resetTryOn}>
                                    Try Another Photo
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {/* 3D Viewer Modal */}
                {show3DViewer && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
                        <div className="relative w-full max-w-4xl aspect-square bg-[#050505] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">

                            {/* Close button - High Z-index */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation(); // Stop event bubbling
                                    setShow3DViewer(false);
                                }}
                                className="absolute top-6 right-6 z-[110] w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all cursor-pointer backdrop-blur-md border border-white/10"
                            >
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* 3D Scene */}
                            <ShoeScene
                                modelPath={currentShoeData.modelPath} // Use dynamic model path based on selection
                                interactive={true}
                                autoRotate={true}
                                modelScale={1.5}
                                className="w-full h-full"
                            />

                            {/* Bottom bar */}
                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-6 py-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">
                                <div>
                                    <h3 className="font-semibold text-white text-lg">{currentShoeData.name}</h3>
                                    <p className="text-sm text-white/60">{currentShoeData.price}</p>
                                </div>
                                <Button variant="glow" size="lg">
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
