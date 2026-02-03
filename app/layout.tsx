import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { MouseTracker } from "@/components/ui/mouse-tracker";

import { ThreeBackground } from "@/components/ui/three-background";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thiruvenkatam.V | Founder & Product Designer",
  description: "Portfolio of Thiruvenkatam.V - Founder, Product Designer, and Software Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased text-primary-text font-sans`}
      >
        <ThreeBackground />
        <MouseTracker />
        {children}
      </body>
    </html>
  );
}
