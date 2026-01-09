"use client";

import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Dynamic import for 3D scene
const ShoeScene = dynamic(
    () => import("@/components/3d/shoe-scene").then((mod) => mod.ShoeScene),
    { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
    const heroRef = useRef<HTMLDivElement>(null);
    const shoeRef = useRef<HTMLDivElement>(null);
    const scrollProgressRef = useRef(0);

    useEffect(() => {
        if (!heroRef.current || !shoeRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom center",
                    scrub: 0.5,
                    onUpdate: (self) => {
                        scrollProgressRef.current = self.progress;
                    },
                },
            });

            // Simple Vertical Parallax
            // No messy scaling or rotation that could push it off-screen
            tl.to(
                shoeRef.current,
                {
                    yPercent: 30,  // Move down gently
                    ease: "none",
                }
            );
        }, heroRef);

        // Mouse Parallax
        const handleMouseMove = (e: MouseEvent) => {
            if (!heroRef.current) return;
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 20;
            const y = (clientY / window.innerHeight - 0.5) * 20;

            gsap.to(".hero-glow", {
                x,
                y,
                duration: 1,
                ease: "power2.out",
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            ctx.revert();
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center"
        >
            {/* --- Background --- */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[#050505]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1),transparent_70%)] opacity-60" />
                <div className="hero-glow absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8b5cf6] blur-[120px] opacity-20 rounded-full" />
            </div>

            {/* --- Content --- */}
            <div className="container-wide relative z-10 pt-20">
                <div className="grid lg:grid-cols-2 gap-8 items-center h-full">

                    {/* Left: Text */}
                    <div className="text-center lg:text-left space-y-8">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                            <span className="flex items-center gap-2 text-sm text-white/80">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                                Now in Public Beta
                            </span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                            Cinematic <br />
                            <span className="text-gradient">3D Try-On</span> <br />
                            for Shoes
                        </h1>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button variant="glow" size="xl" asChild>
                                <a href="/try-on">Try It Now</a>
                            </Button>
                            <Button variant="outline" size="xl" asChild>
                                <a href="/store">View Store</a>
                            </Button>
                        </div>
                    </div>

                    {/* Right: 3D Shoe Container */}
                    {/* Strictly Centered - No Justify End */}
                    <div className="relative h-[600px] w-full flex items-center justify-center">
                        <div
                            ref={shoeRef}
                            className="relative w-full h-full z-20"
                        >
                            <ShoeScene
                                modelPath="/3d/redNike.glb"
                                scrollRef={scrollProgressRef}
                                interactive={false}
                                className="w-full h-full"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default HeroSection;
