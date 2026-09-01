"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { registerGSAP, gsap, ScrollTrigger } from "@/lib/gsap";
import { Project } from "@/data/projects";

interface NextProjectProps {
  nextProject: Project;
}

export default function NextProject({ nextProject }: NextProjectProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.from(".next-reveal", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [nextProject.slug]);

  return (
    <section
      ref={containerRef}
      className="py-24 sm:py-32 md:py-40 px-6 sm:px-10 md:px-16 bg-[#141413] text-[#FBFBFA] border-t border-[#2C2B27]"
    >
      <div className="max-w-7xl mx-auto">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group block space-y-8 focus:outline-hidden"
        >
          {/* Top Identifier */}
          <div className="next-reveal flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase border-b border-[#2C2B27] pb-4">
            <span className="flex items-center gap-2 text-[#DDD8CE]">
              <span>NEXT CASE STUDY</span>
              <span className="text-[#857B6E]">[ {nextProject.number} / 05 ]</span>
            </span>
            <span className="hidden sm:inline text-[#8E8B83]">
              {nextProject.category} • {nextProject.year}
            </span>
          </div>

          {/* Major Title Link with Hover Transition */}
          <div className="next-reveal flex flex-col md:flex-row md:items-end justify-between gap-8 py-6">
            <div className="space-y-4 max-w-3xl">
              <span className="font-mono text-xs text-[#857B6E] uppercase tracking-widest block">
                {nextProject.location}
              </span>
              <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#FBFBFA] group-hover:text-[#DDD8CE] transition-colors leading-[1.05]">
                {nextProject.title}
              </h3>
              <p className="text-sm sm:text-base text-[#8E8B83] font-sans line-clamp-2 max-w-xl">
                {nextProject.subtitle}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#3A3935] group-hover:border-white group-hover:bg-white text-white group-hover:text-[#141413] flex items-center justify-center transition-all duration-500">
                <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>

          {/* Bottom preview bar */}
          <div className="next-reveal flex items-center justify-between font-mono text-xs text-[#686660] pt-4 border-t border-[#2C2B27]">
            <span>EXPLORE FULL SPATIAL CASE STUDY</span>
            <span className="flex items-center gap-1 text-[#8E8B83]">
              CONTINUE READING
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
