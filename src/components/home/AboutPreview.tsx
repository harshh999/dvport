"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { registerGSAP, gsap } from "@/lib/gsap";

export default function AboutPreview() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.from(".about-reveal", {
        y: 20,
        opacity: 0,
        duration: 1.4,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-16 sm:py-28 md:py-36 px-5 sm:px-10 md:px-16 bg-[#F5F3EC] border-y border-[#E5E1D7] scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
        {/* Top Intro Area: 2-Column Grid */}
        <header className="about-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-2">
            <span className="font-mono text-xs tracking-widest text-[#857B6E] uppercase block">
              [ 01 ] — BIOGRAPHY & ETHOS
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#141413] tracking-tight leading-[1.08]">
              About Devashree
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-7">
            <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#686660] font-light leading-relaxed">
              A design approach rooted in balance, material, and light.
            </p>
          </div>
        </header>

        {/* Single Horizontal Divider */}
        <div className="w-full border-b border-[#E5E1D7]" />

        {/* Main Content Grid: Left Column + Right Education Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Shared Left Edge */}
          <div className="lg:col-span-7 space-y-8 about-reveal">
            {/* Short Quote */}
            <blockquote className="font-serif text-2xl sm:text-3xl text-[#141413] leading-[1.35] max-w-[850px] font-normal border-l-2 border-[#141413] pl-6 py-1">
              &ldquo;Designing quiet, thoughtful spaces through material, light, and proportion.&rdquo;
            </blockquote>

            {/* Short Biography Paragraphs */}
            <div className="space-y-4 max-w-xl text-[#686660] font-sans text-base sm:text-lg leading-relaxed">
              <p>
                Devashree Vaid is an interior designer focused on creating calm, tactile, and considered spaces.
              </p>
              <p>
                Her work explores the relationship between people, materials, light, and space.
              </p>
            </div>

            {/* Understated CTA Aligned Exactly to Left Edge */}
            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#141413] hover:text-[#857B6E] transition-colors border-b border-[#141413] pb-1"
              >
                <span>READ FULL BIOGRAPHY & METHODOLOGY ↗</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Anchored Education & Experience Card */}
          <div className="lg:col-span-5 about-reveal">
            <div className="bg-[#FBFBFA] border border-[#E5E1D7] rounded-xl p-6 sm:p-10 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-3 font-mono text-xs text-[#8E8B83] tracking-widest uppercase">
                <span>EDUCATION &amp; EXPERIENCE</span>
                <span>BACKGROUND</span>
              </div>

              <div className="space-y-6">
                {/* Experience */}
                <div className="space-y-1 pb-5 border-b border-[#E5E1D7]/70">
                  <span className="font-mono text-[11px] text-[#8E8B83] uppercase tracking-wider block">
                    EXPERIENCE • 3 MONTHS
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#141413] font-normal">
                    Naandi Parikh
                  </h3>
                  <p className="text-xs font-sans text-[#686660]">
                    Junior Interior Designer • Ahmedabad, India
                  </p>
                </div>

                {/* Bachelor's Degree */}
                <div className="space-y-1 pb-5 border-b border-[#E5E1D7]/70">
                  <span className="font-mono text-[11px] text-[#8E8B83] uppercase tracking-wider block">
                    BACHELOR&apos;S DEGREE
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#141413] font-normal">
                    Navrachna University
                  </h3>
                  <p className="text-xs font-sans text-[#686660]">
                    B.Des. Interior Design
                  </p>
                </div>

                {/* Higher Secondary */}
                <div className="space-y-1">
                  <span className="font-mono text-[11px] text-[#8E8B83] uppercase tracking-wider block">
                    HIGHER SECONDARY
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#141413] font-normal">
                    M.V. Dhulesia
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
