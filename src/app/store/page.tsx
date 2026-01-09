"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Dynamic import for 3D scene
const ShoeScene = dynamic(
    () => import("@/components/3d/shoe-scene").then((mod) => mod.ShoeScene),
    { ssr: false }
);

const product = {
    id: "pink-sneaker-001",
    name: "VISO Pink Runner",
    price: 189.99,
    description: "Premium comfort meets stunning design. The VISO Pink Runner features a breathable mesh upper and responsive cushioning for all-day wear.",
    modelPath: "/3d/pink.glb",
    colors: ["Pink"],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
};

export default function StorePage() {
    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container-wide">
                {/* Breadcrumb */}
                <nav className="mb-8">
                    <ol className="flex items-center gap-2 text-sm text-white/40">
                        <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li>/</li>
                        <li><Link href="/store" className="hover:text-white transition-colors">Store</Link></li>
                        <li>/</li>
                        <li className="text-white">{product.name}</li>
                    </ol>
                </nav>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left: 3D Viewer */}
                    <div className="relative">
                        {/* Main 3D Viewer */}
                        <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.2),transparent_70%)]" />

                            {/* 3D Shoe */}
                            <ShoeScene
                                modelPath={product.modelPath}
                                interactive={true}
                                autoRotate={true}
                                className="w-full h-full"
                            />

                            {/* Drag hint */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
                                <span className="text-xs text-white/60">Drag to rotate</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Product Details */}
                    <div className="lg:sticky lg:top-32">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ec4899]/20 border border-[#ec4899]/30 mb-4">
                            <span className="text-xs font-medium text-[#ec4899]">NEW ARRIVAL</span>
                        </div>

                        {/* Title & Price */}
                        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">
                            {product.name}
                        </h1>
                        <p className="text-3xl font-bold text-gradient mb-6">
                            ${product.price.toFixed(2)}
                        </p>

                        {/* Description */}
                        <p className="text-lg text-white/60 leading-relaxed mb-8">
                            {product.description}
                        </p>

                        {/* Size Selector */}
                        <div className="mb-8">
                            <label className="text-sm font-medium text-white mb-3 block">Select Size</label>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-[#ec4899]/50 transition-all duration-300 text-sm font-medium"
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Button variant="glow" size="xl" className="flex-1" asChild>
                                <Link href={`/try-on?shoe=${product.id}`}>
                                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    Try On
                                </Link>
                            </Button>
                            <Button variant="secondary" size="xl" className="flex-1">
                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                                Add to Cart
                            </Button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: "🚚", label: "Free Shipping" },
                                { icon: "↩️", label: "Easy Returns" },
                                { icon: "✨", label: "Premium Quality" },
                                { icon: "🛡️", label: "1 Year Warranty" },
                            ].map((feature) => (
                                <div
                                    key={feature.label}
                                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5"
                                >
                                    <span className="text-xl">{feature.icon}</span>
                                    <span className="text-sm text-white/60">{feature.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
