import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { profileData } from "@/data/profile";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Devashree Vaid — Interior Designer & Spatial Strategist",
    template: "%s | Devashree Vaid",
  },
  description:
    "Interior design portfolio of Devashree Vaid (Navrachna University). Minimal, modern, and tactile interior architecture, space planning, and 3D visualization.",
  keywords: [
    "Devashree Vaid",
    "Interior Designer",
    "Navrachna University",
    "Interior Design Portfolio",
    "Minimal Architecture",
    "Space Planning",
    "AutoCAD",
    "SketchUp",
    "Enscape",
    "Ahmedabad",
    "Vadodara",
    "Gujarat",
  ],
  authors: [{ name: "Devashree Vaid" }],
  creator: "Devashree Vaid",
  openGraph: {
    title: "Devashree Vaid — Interior Designer",
    description: "Creating thoughtful interiors through material, proportion, light and spatial experience.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FBFBFA] text-[#141413] selection:bg-[#141413] selection:text-[#FBFBFA]">
        <SmoothScroll>
          <Navbar />
          <div className="flex-1 w-full">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
