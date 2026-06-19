import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shree Radha Studio | Premium Ethnic Wear Manufacturer & Wholesale",
  description: "India's leading ethnic wear manufacturer and wholesale supplier based in Gandhi Nagar, Delhi. Specializing in Lehenga, Saree, Gown, and Indo-Western fashion since 1998.",
  keywords: ["Ethnic Wear Manufacturer", "Wholesale Saree Delhi", "Lehenga Supplier India", "Shree Radha Studio", "Gandhi Nagar Textile Market"],
};

import NextAuthProvider from "@/components/providers/NextAuthProvider";
import { ModalProvider } from "@/components/providers/ModalProvider";
import MouseSpotlight from "@/components/ui/MouseSpotlight";
import CinematicIntro from "@/components/ui/CinematicIntro";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans min-h-screen bg-brand-background text-brand-text`}>
        <NextAuthProvider>
          <ModalProvider>
            <CinematicIntro />
            <MouseSpotlight />
            {children}
          </ModalProvider>
        </NextAuthProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
