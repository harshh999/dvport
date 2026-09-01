"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { registerGSAP, gsap } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";
import { coreSkillsList } from "@/data/skills";

export default function SkillsPreview() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        ".skill-anim-item",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-24 sm:py-32 px-6 sm:px-10 md:px-16 bg-[#F5F3EC] border-t border-[#E5E1D7] scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
        <SectionHeading
          number="03"
          eyebrow="CAPABILITIES & SOFTWARE"
          title="Skills & Tools"
          description="Technical drafting proficiency, 3D visualization, and spatial planning competencies."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Software Tools Editorial List */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-3 font-mono text-xs text-[#8E8B83] uppercase tracking-widest">
              <span>SOFTWARE</span>
              <span>PROFICIENCY</span>
            </div>

            <div className="divide-y divide-[#E5E1D7] border-b border-[#E5E1D7]">
              {profileData.software.map((sw, idx) => (
                <div
                  key={idx}
                  className="skill-anim-item group py-4 sm:py-5 flex flex-col justify-center transition-all duration-300 hover:pl-1.5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3 sm:gap-4">
                      <span className="font-mono text-xs text-[#8E8B83] shrink-0">
                        {`0${idx + 1}`}
                      </span>
                      <h4 className="font-serif text-2xl sm:text-3xl text-[#141413] font-normal group-hover:text-[#857B6E] transition-colors leading-tight">
                        {sw.name}
                      </h4>
                    </div>

                    <span className="font-mono text-[11px] sm:text-xs text-[#8E8B83] uppercase tracking-wider shrink-0">
                      {sw.level.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs font-sans text-[#686660] pt-1 pl-7 sm:pl-9">
                    {sw.category}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Core Design Capabilities Editorial List */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-3 font-mono text-xs text-[#8E8B83] uppercase tracking-widest">
              <span>DESIGN CAPABILITIES</span>
              <span>SPECIALIZATION</span>
            </div>

            <div className="divide-y divide-[#E5E1D7] border-b border-[#E5E1D7]">
              {coreSkillsList.map((skill, idx) => (
                <div
                  key={idx}
                  className="skill-anim-item group py-3.5 sm:py-4 flex items-center justify-between transition-all duration-300 hover:pl-1.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#857B6E] font-medium">
                      [ 0{idx + 1} ]
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-[#141413] font-normal group-hover:text-[#857B6E] transition-colors">
                      {skill}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-[#8E8B83] uppercase tracking-wider">
                    CORE
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/skills"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#141413] hover:text-[#857B6E] transition-colors border-b border-[#141413] pb-1"
              >
                <span>Explore Technical & Spatial Methodology</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
