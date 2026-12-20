"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { registerGSAP, gsap } from "@/lib/gsap";
import PortraitPlaceholder from "@/components/ui/PortraitPlaceholder";
import { profileData } from "@/data/profile";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const metadataRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Subtle entrance animation
      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 1.0, delay: 0.2 }
      )
        .fromTo(
          ".hero-heading-line",
          { opacity: 0, y: 40, skewY: 2 },
          { opacity: 1, y: 0, skewY: 0, duration: 1.2, stagger: 0.15 },
          "-=0.7"
        )
        .fromTo(
          portraitRef.current,
          { opacity: 0, scale: 0.96, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: "power2.out" },
          "-=1.0"
        )
        .fromTo(
          ".hero-meta-item",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 },
          "-=0.8"
        );

      // Subtle portrait parallax on scroll
      if (portraitRef.current && heroRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[92vh] sm:min-h-[96vh] flex flex-col justify-between pt-24 sm:pt-36 md:pt-40 pb-10 sm:pb-16 px-5 sm:px-10 md:px-16 overflow-hidden bg-[#FBFBFA] scroll-mt-28"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 architectural-grid opacity-40 pointer-events-none" />

      {/* Main Asymmetric Grid Composition */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center my-auto">
        {/* Left Typography & Identity Column */}
        <div ref={textContainerRef} className="lg:col-span-7 space-y-8 sm:space-y-10">
          {/* Eyebrow and Status */}
          <div className="hero-eyebrow flex flex-wrap items-center gap-3 text-xs font-mono tracking-widest text-[#686660] uppercase">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5F2EB] border border-[#E5E1D7] rounded-full text-[#857B6E]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              INTERIOR DESIGNER
            </span>
            <span className="hidden sm:inline text-[#DDD8CE]">•</span>
            <span className="text-[#8E8B83]">AHMEDABAD, INDIA</span>
          </div>

          {/* Main Name & Title */}
          <div className="space-y-3">
            <h1 className="hero-heading-line font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-[#141413] tracking-tight leading-[1.02] sm:leading-[0.98]">
              Devashree Vaid
            </h1>
            <p className="hero-heading-line font-serif italic text-xl sm:text-3xl md:text-4xl text-[#686660] font-light tracking-normal leading-snug pt-1">
              Designing spaces with intention, materiality &amp; light.
            </p>
          </div>

          {/* Description */}
          <div className="max-w-xl text-[#686660] text-sm sm:text-base leading-relaxed font-sans">
            <p className="hero-meta-item">
              {profileData.tagline}
            </p>
          </div>

          {/* Quick Action Navigation */}
          <div className="hero-meta-item flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141413] text-[#FBFBFA] text-xs font-mono uppercase tracking-widest hover:bg-[#3A3935] transition-all duration-300 shadow-xs"
            >
              <span>See Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/70 border border-[#E5E1D7] text-[#141413] hover:bg-[#F5F2EB] text-xs font-mono uppercase tracking-widest transition-colors duration-300"
            >
              <span>About Me</span>
            </Link>
          </div>
        </div>

        {/* Right Portrait & Architectural Stamp Column */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
          <div ref={portraitRef} className="relative w-full flex justify-center lg:justify-end">
            <PortraitPlaceholder src="/rest/pfp.png" />
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar / Scroll Cue */}
      <div
        ref={metadataRef}
        className="relative z-10 max-w-7xl mx-auto w-full pt-8 mt-12 border-t border-[#E5E1D7] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#8E8B83]"
      >
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-center">
          <span className="text-[#686660] font-medium">B.DES 2021—2025</span>
          <span>•</span>
          <span>AUTOCAD / SKETCHUP / VECTORWORKS</span>
        </div>

        <a
          href="#projects"
          className="group inline-flex items-center gap-2 text-[#686660] hover:text-[#141413] transition-colors"
        >
          <span className="uppercase tracking-wider text-[11px]">SCROLL TO WORK</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
}
