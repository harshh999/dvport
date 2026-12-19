"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ArchitecturalImage from "@/components/ui/ArchitecturalImage";
import { projectsData } from "@/data/projects";

const categories = ["All", "Residential", "Commercial", "Hospitality"] as const;

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-28 sm:pt-36 pb-24 sm:pb-36 px-6 sm:px-10 md:px-16 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        {/* Page Header */}
        <SectionHeading
          number="03"
          eyebrow="SELECTED ARCHIVE"
          title="Project Index"
          description="A curated catalog of 05 interior design works spanning residential sanctuaries, creative ateliers, and tactile hospitality environments."
        />

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#E5E1D7] py-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[#141413] text-[#FBFBFA]"
                    : "bg-[#F5F3EC] text-[#686660] hover:text-[#141413] border border-[#E5E1D7]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-[#8E8B83]">
            SHOWING {filteredProjects.length} OF 05 WORKS
          </span>
        </div>

        {/* Visual Project Grid */}
        <div className="space-y-24 sm:space-y-32">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="group border-t border-[#E5E1D7] pt-12 sm:pt-16"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block relative overflow-hidden rounded-xl focus:outline-hidden"
                    >
                      <ArchitecturalImage
                        src={project.coverImage.url}
                        alt={project.coverImage.alt}
                        caption={project.coverImage.caption}
                        aspectRatio={project.coverImage.aspectRatio}
                        type={project.coverImage.type}
                        projectNumber={project.number}
                        projectTitle={project.title}
                        showOverlayInfo={false}
                        enableLightbox={false}
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                      />
                    </Link>
                  </div>

                  {/* Details Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 sm:space-y-8 ${
                      isEven ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-3 font-mono text-xs text-[#8E8B83] uppercase">
                      <span className="text-[#857B6E] font-medium">
                        [ {project.number} / 05 ]
                      </span>
                      <span>
                        {project.category} • {project.year}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-block group-hover:text-[#857B6E] transition-colors"
                      >
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141413] tracking-tight leading-[1.08]">
                          {project.title}
                        </h2>
                      </Link>
                      <p className="text-xs font-mono uppercase tracking-widest text-[#8E8B83]">
                        {project.location} {project.area ? `• ${project.area}` : ""}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="space-y-2 pt-1">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8E8B83]">
                        MATERIAL PALETTE:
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
      </div>
    </main>
  );
}
