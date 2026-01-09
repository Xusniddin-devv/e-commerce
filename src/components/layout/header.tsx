"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";

const navLinks = [
    { href: "/store", label: "Store" },
    { href: "/try-on", label: "Try On" },
    { href: "#features", label: "Features" },
    { href: "#how-it-works", label: "How It Works" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { isMenuOpen, toggleMenu } = useAppStore();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled
                    ? "bg-black/60 backdrop-blur-xl border-b border-white/5"
                    : "bg-transparent"
            )}
        >
            <div className="container-wide">
                <nav className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2 group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center shadow-lg group-hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-shadow duration-300">
                            <span className="text-white font-bold text-lg">V</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight">
                            <span className="text-white">VISO</span>
                            <span className="text-gradient"> TRY-ON</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="ghost" size="sm">
                            Sign In
                        </Button>
                        <Button variant="glow" size="sm">
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        <span
                            className={cn(
                                "w-6 h-0.5 bg-white transition-all duration-300",
                                isMenuOpen && "rotate-45 translate-y-2"
                            )}
                        />
                        <span
                            className={cn(
                                "w-6 h-0.5 bg-white transition-all duration-300",
                                isMenuOpen && "opacity-0"
                            )}
                        />
                        <span
                            className={cn(
                                "w-6 h-0.5 bg-white transition-all duration-300",
                                isMenuOpen && "-rotate-45 -translate-y-2"
                            )}
                        />
                    </button>
                </nav>

                {/* Mobile Menu */}
                <div
                    className={cn(
                        "md:hidden overflow-hidden transition-all duration-500",
                        isMenuOpen ? "max-h-[400px] pb-6" : "max-h-0"
                    )}
                >
                    <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-lg text-white/70 hover:text-white transition-colors py-2"
                                onClick={toggleMenu}
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="flex flex-col gap-3 pt-4">
                            <Button variant="outline" className="w-full">
                                Sign In
                            </Button>
                            <Button variant="glow" className="w-full">
                                Get Started
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
