"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { registerGSAP, gsap, ScrollTrigger } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import ArchitecturalImage from "@/components/ui/ArchitecturalImage";
import { projectsData } from "@/data/projects";

export default function ProjectsShowcase() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const projectCards = gsap.utils.toArray<HTMLElement>(".project-editorial-row");
      projectCards.forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-24 sm:py-32 md:py-40 px-6 sm:px-10 md:px-16 bg-[#FBFBFA] scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto space-y-24 sm:space-y-32">
        <SectionHeading
          number="02"
          eyebrow="PORTFOLIO ARCHIVE"
          title="Selected Projects"
          description="A curated index of residential, commercial, and hospitality spaces exploring material honesty, daylight, and custom millwork."
        />

        {/* 5 Projects with Alternating Editorial Layouts */}
        <div className="space-y-28 sm:space-y-36">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="project-editorial-row group border-t border-[#E5E1D7] pt-12 sm:pt-16"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image Column: Large Editorial Showcase */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block relative overflow-hidden focus:outline-hidden"
                      tabIndex={0}
                    >
                      <ArchitecturalImage
                        src={project.coverImage.url}
                        alt={project.coverImage.alt}
                        caption={project.coverImage.caption}
                        aspectRatio={project.coverImage.aspectRatio}
                        type={project.coverImage.type}
                        projectNumber={project.number}
                        projectTitle={project.title}
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                      />
                    </Link>
                  </div>

                  {/* Text / Metadata Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 sm:space-y-8 ${
                      isEven ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
                    }`}
                  >
                    {/* Project Header Info */}
                    <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-3 font-mono text-xs text-[#8E8B83] uppercase">
                      <span className="text-[#857B6E] font-medium">
                        PROJECT [ {project.number} ]
                      </span>
                      <span>
                        {project.category} • {project.year}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="space-y-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-block group-hover:text-[#857B6E] transition-colors"
                      >
                        <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141413] tracking-tight leading-[1.08]">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-xs font-mono uppercase tracking-widest text-[#8E8B83]">
                        {project.location} {project.area ? `• ${project.area}` : ""}
                      </p>
                    </div>

                    {/* Summary Description */}
                    <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Materials Tag List */}
                    <div className="space-y-2 pt-1">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8E8B83]">
                        PRIMARY MATERIALITY:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.materials.slice(0, 3).map((mat, mIdx) => (
                          <span
                            key={mIdx}
                            className="px-2.5 py-1 text-xs font-sans bg-[#F5F2EB] border border-[#E5E1D7] text-[#686660]"
                          >
                            {mat.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* View Case Study CTA Link */}
                    <div className="pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/btn inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#141413] hover:text-[#857B6E] transition-colors"
                      >
                        <span className="border-b border-[#141413] group-hover/btn:border-[#857B6E] pb-0.5">
                          View Project Case Study
                        </span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View Archive Link */}
        <div className="pt-12 border-t border-[#E5E1D7] text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#141413] text-[#FBFBFA] font-mono text-xs uppercase tracking-widest hover:bg-[#3A3935] transition-colors shadow-xs"
          >
            <span>View Full Project Archive (05)</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
