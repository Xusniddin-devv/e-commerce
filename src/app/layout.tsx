import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header, Footer, SmoothScrollProvider } from "@/components/layout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VISO TRY-ON | Cinematic 3D Shoe Try-On",
  description:
    "Embed a cinematic, web-based 3D shoe try-on experience into your e-commerce website. No apps, no friction—just premium visual shopping.",
  keywords: [
    "3D try-on",
    "virtual shoe fitting",
    "e-commerce",
    "AR shoes",
    "shoe visualization",
  ],
  authors: [{ name: "VISO TRY-ON" }],
  openGraph: {
    title: "VISO TRY-ON | Cinematic 3D Shoe Try-On",
    description:
      "Embed a cinematic, web-based 3D shoe try-on experience into your e-commerce website.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VISO TRY-ON",
    description: "Cinematic 3D Shoe Try-On for E-commerce",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-[#050505] text-white`}
        suppressHydrationWarning
      >
        <SmoothScrollProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
