"use client";

import { Button } from "@/components/ui/button";

export function CTASection() {
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8b5cf6]/10 to-[#050505]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.2),transparent_70%)]" />

            <div className="container-wide relative">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Main CTA Card */}
                    <div className="relative p-12 md:p-16 rounded-3xl overflow-hidden">
                        {/* Glass Background */}
                        <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl" />

                        {/* Glow Effects */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#8b5cf6] to-transparent" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent" />

                        {/* Content */}
                        <div className="relative z-10">
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                                Ready to <span className="text-gradient">Transform</span>
                                <br />
                                Your Store?
                            </h2>
                            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
                                Join hundreds of brands using VISO TRY-ON to increase conversions
                                and reduce returns. Start your free trial today.
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Button variant="glow" size="xl">
                                    Start Free Trial
                                    <svg
                                        className="w-5 h-5 ml-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                                        />
                                    </svg>
                                </Button>
                                <Button variant="outline" size="xl">
                                    Schedule Demo
                                </Button>
                            </div>

                            {/* Trust Features */}
                            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/40">
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>14-day free trial</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>No credit card required</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Cancel anytime</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
