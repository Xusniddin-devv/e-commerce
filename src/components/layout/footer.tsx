import Link from "next/link";

const footerLinks = {
    product: [
        { href: "#features", label: "Features" },
        { href: "#pricing", label: "Pricing" },
        { href: "/try-on", label: "Try Demo" },
    ],
    company: [
        { href: "/about", label: "About" },
        { href: "/blog", label: "Blog" },
        { href: "/careers", label: "Careers" },
    ],
    resources: [
        { href: "/docs", label: "Documentation" },
        { href: "/support", label: "Support" },
        { href: "/api", label: "API" },
    ],
    legal: [
        { href: "/privacy", label: "Privacy" },
        { href: "/terms", label: "Terms" },
    ],
};

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black/40">
            <div className="container-wide py-16">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
                                <span className="text-white font-bold text-sm">V</span>
                            </div>
                            <span className="text-lg font-bold">
                                <span className="text-white">VISO</span>
                                <span className="text-gradient"> TRY-ON</span>
                            </span>
                        </Link>
                        <p className="text-sm text-white/40 leading-relaxed">
                            Cinematic 3D shoe try-on for modern e-commerce.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/40 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/40 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/40 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/40 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-white/30">
                        © {new Date().getFullYear()} VISO TRY-ON. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {/* Social Links */}
                        {["Twitter", "GitHub", "LinkedIn"].map((social) => (
                            <a
                                key={social}
                                href="#"
                                className="text-sm text-white/30 hover:text-white transition-colors"
                            >
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
