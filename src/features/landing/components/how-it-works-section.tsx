"use client";

const steps = [
    {
        number: "01",
        title: "Upload Your Photo",
        description: "Take or upload a photo showing your feet. Our system works with any angle.",
        visual: "📸",
    },
    {
        number: "02",
        title: "Browse Shoes",
        description: "Explore the catalog and select any shoe you want to try on virtually.",
        visual: "👟",
    },
    {
        number: "03",
        title: "Try It On",
        description: "See the 3D shoe rendered on your photo. Rotate, scale, and compare options.",
        visual: "✨",
    },
    {
        number: "04",
        title: "Buy with Confidence",
        description: "Make your purchase knowing exactly how the shoes will look on you.",
        visual: "🛒",
    },
];

export function HowItWorksSection() {
    return (
        <section id="how-it-works" className="section-padding relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#8b5cf6]/5 to-transparent" />
            <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#06b6d4]/5 to-transparent" />

            <div className="container-wide relative">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <span className="text-sm font-medium text-[#06b6d4] tracking-wider uppercase mb-4 block">
                        How It Works
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                        Simple. <span className="text-gradient">Intuitive.</span> Fast.
                    </h2>
                    <p className="text-lg text-white/60">
                        A seamless try-on experience in four easy steps.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="relative group"
                            >
                                {/* Step Card */}
                                <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500 h-full">
                                    {/* Step Number */}
                                    <div className="absolute -top-4 left-8 px-3 py-1 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-sm font-bold">
                                        {step.number}
                                    </div>

                                    {/* Visual */}
                                    <div className="text-5xl mb-6 mt-2">{step.visual}</div>

                                    {/* Content */}
                                    <h3 className="text-xl font-semibold text-white mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-white/50 leading-relaxed text-sm">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Arrow (hidden on last item) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center">
                                        <svg
                                            className="w-6 h-6 text-white/20"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HowItWorksSection;
