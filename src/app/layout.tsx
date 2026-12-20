import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://devashreevaid.vercel.app";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBFBFA",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Devashree Vaid — Interior Designer & Spatial Strategist",
    template: "%s | Devashree Vaid",
  },
  description:
    "Interior design portfolio of Devashree Vaid (B.Des. Navrachna University, Junior Interior Designer at Naandi Parikh, Ahmedabad). Residential interiors, healthcare seating systems, bespoke furniture design, and adaptive reuse.",
  keywords: [
    "Devashree Vaid",
    "Interior Designer",
    "Interior Designer Ahmedabad",
    "Interior Designer Vadodara",
    "Interior Architecture",
    "Interior Design Portfolio",
    "Residential Interior Design",
    "Healthcare Interior Design",
    "Furniture Design",
    "Adaptive Reuse",
    "Space Planning",
    "Navrachna University",
    "AutoCAD",
    "SketchUp",
    "Vectorworks",
    "Gujarat",
    "India",
  ],
  authors: [{ name: "Devashree Vaid" }],
  creator: "Devashree Vaid",
  publisher: "Devashree Vaid",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Devashree Vaid — Interior Designer & Spatial Strategist",
    description:
      "Creating thoughtful interiors through material, proportion, light, and spatial experience.",
    url: BASE_URL,
    siteName: "Devashree Vaid — Interior Design",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/rest/pfp.png",
        width: 1086,
        height: 1448,
        alt: "Devashree Vaid — Interior Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devashree Vaid — Interior Designer",
    description:
      "Interior design portfolio featuring residential interiors, healthcare design, furniture prototyping, and adaptive reuse.",
    images: ["/rest/pfp.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Devashree Vaid",
  jobTitle: "Interior Designer",
  url: BASE_URL,
  image: `${BASE_URL}/rest/pfp.png`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Navrachna University",
  },
  worksFor: {
    "@type": "Organization",
    name: "Naandi Parikh",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Interior Design",
    "Spatial Planning",
    "Healthcare Interior Design",
    "Residential Kitchen Design",
    "Furniture Design",
    "Adaptive Reuse",
    "AutoCAD",
    "SketchUp",
    "Vectorworks",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScroll>
          <Navbar />
          <div className="flex-1 w-full">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
