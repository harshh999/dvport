import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import PortraitPlaceholder from "@/components/ui/PortraitPlaceholder";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "About Devashree Vaid — Interior Designer & Spatial Strategist",
  description: "Learn about Devashree Vaid's education at Navrachna University, design philosophy, and approach to interior architecture.",
};

export default function AboutPage() {
  return (
    <main className="pt-36 sm:pt-44 md:pt-48 pb-24 sm:pb-36 px-6 sm:px-10 md:px-16 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Top Intro Area: 2-Column Grid with Navbar Clearance */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-2">
            <span className="font-mono text-xs tracking-widest text-[#857B6E] uppercase block">
              [ 01 ] — BIOGRAPHY & ETHOS
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#141413] tracking-tight leading-[1.08]">
              About Devashree
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pt-7">
            <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#686660] font-light leading-relaxed">
              A design approach rooted in balance, material, and light.
            </p>
          </div>
        </header>

        {/* Single Horizontal Divider */}
        <div className="w-full border-b border-[#E5E1D7]" />

        {/* Main Content Grid: Narrative + Portrait */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Narrative Column: Shared Left Edge */}
          <div className="lg:col-span-7 space-y-8">
            <blockquote className="font-serif text-2xl sm:text-3xl text-[#141413] leading-[1.35] max-w-[850px] font-normal border-l-2 border-[#141413] pl-6 py-1">
              &ldquo;Designing quiet, thoughtful spaces through material, light, and proportion.&rdquo;
            </blockquote>

            <div className="space-y-4 max-w-xl text-[#686660] font-sans text-base sm:text-lg leading-relaxed">
              <p>
                Devashree Vaid is an interior designer focused on creating calm, tactile, and considered spaces.
              </p>
              <p>
                Her work explores the relationship between people, materials, light, and space.
              </p>
            </div>

            {/* Restrained Key Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E5E1D7]">
              {profileData.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-1 bg-[#F5F2EB] p-3.5 border border-[#E5E1D7]">
                  <span className="font-serif text-xl sm:text-2xl text-[#141413] block font-normal">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[10px] text-[#8E8B83] uppercase tracking-wider block">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Portrait Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end space-y-4">
            <div className="w-full max-w-[380px] space-y-4">
              <PortraitPlaceholder src="/rest/pfp.png" />
              <div className="p-4 bg-[#F5F2EB] border border-[#E5E1D7] font-mono text-xs text-[#686660] space-y-1">
                <div className="flex items-center justify-between text-[#141413] font-medium">
                  <span>DEVASHREE VAID</span>
                  <span>AGE 22</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#8E8B83]">
                  <MapPin className="w-3 h-3 text-[#857B6E]" />
                  <span>Gujarat, India • Navrachna University</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="space-y-8 pt-10 border-t border-[#E5E1D7]">
          <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase border-b border-[#E5E1D7] pb-3">
            <span className="text-[#141413]">PROFESSIONAL EXPERIENCE</span>
            <span>PRACTICE</span>
          </div>

          <div className="bg-[#FBFBFA] border border-[#E5E1D7] rounded-xl p-8 space-y-2 max-w-2xl">
            <span className="font-mono text-[11px] text-[#8E8B83] uppercase tracking-wider block">
              3 MONTHS
            </span>
            <h3 className="font-serif text-2xl text-[#141413] font-normal">
              Naandi Parikh
            </h3>
            <p className="text-sm font-sans text-[#686660]">
              Junior Interior Designer • Ahmedabad, India
            </p>
          </div>
        </section>

        {/* Compact Education Section */}
        <section className="space-y-8 pt-10 border-t border-[#E5E1D7]">
          <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase border-b border-[#E5E1D7] pb-3">
            <span className="text-[#141413]">ACADEMIC BACKGROUND</span>
            <span>EDUCATION</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FBFBFA] border border-[#E5E1D7] p-8 space-y-2">
              <span className="font-mono text-[11px] text-[#8E8B83] uppercase tracking-wider block">
                BACHELOR&apos;S DEGREE
              </span>
              <h3 className="font-serif text-2xl text-[#141413] font-normal">
                Navrachna University
              </h3>
              <p className="text-xs font-sans text-[#686660]">
                B.Des. Interior Design
              </p>
            </div>

            <div className="bg-[#FBFBFA] border border-[#E5E1D7] p-8 space-y-2">
              <span className="font-mono text-[11px] text-[#8E8B83] uppercase tracking-wider block">
                HIGHER SECONDARY
              </span>
              <h3 className="font-serif text-2xl text-[#141413] font-normal">
                M.V. Dhulesia
              </h3>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="pt-10 border-t border-[#E5E1D7] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-2xl text-[#141413]">
              Interested in collaborating?
            </h3>
            <p className="text-xs font-mono text-[#686660]">
              Devashree is open for selected residential, commercial and bespoke design commissions.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] text-[#FBFBFA] font-mono text-xs uppercase tracking-widest hover:bg-[#3A3935] transition-colors"
          >
            <span>Initiate Dialogue</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
