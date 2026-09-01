"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Layers, Compass } from "lucide-react";
import ArchitecturalImage from "@/components/ui/ArchitecturalImage";
import { Project } from "@/data/projects";

interface ProjectHeroProps {
  project: Project;
}

export default function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 px-6 sm:px-10 md:px-16 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Top Back link & Breadcrumbs */}
        <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-4 font-mono text-xs text-[#8E8B83] uppercase">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-[#141413] hover:text-[#857B6E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Projects</span>
          </Link>
          <span className="text-[#857B6E]">
            PROJECT [ {project.number} / 05 ]
          </span>
        </div>

        {/* Title & Headline */}
        <div className="space-y-6 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F5F2EB] border border-[#E5E1D7] text-xs font-mono text-[#857B6E] uppercase">
            <span>{project.category}</span>
            <span>•</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#141413] tracking-tight leading-[1.04]">
            {project.title}
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-[#686660] font-light leading-relaxed max-w-3xl">
            {project.subtitle}
          </p>
        </div>

        {/* 4-Field Metadata Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 bg-[#F4F1EA] border border-[#E5E1D7] font-sans">
          <div className="space-y-1.5 border-l-2 border-[#857B6E] pl-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B83] block">
              TYPOLOGY
            </span>
            <p className="text-sm sm:text-base font-medium text-[#141413]">
              {project.category} {project.area ? `(${project.area})` : ""}
            </p>
          </div>

          <div className="space-y-1.5 border-l-2 border-[#857B6E] pl-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B83] block">
              LOCATION
            </span>
            <p className="text-sm sm:text-base font-medium text-[#141413]">
              {project.location}
            </p>
          </div>

          <div className="space-y-1.5 border-l-2 border-[#857B6E] pl-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B83] block">
              YEAR & STATUS
            </span>
            <p className="text-sm sm:text-base font-medium text-[#141413]">
              {project.year} • Completed
            </p>
          </div>

          <div className="space-y-1.5 border-l-2 border-[#857B6E] pl-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B83] block">
              PRIMARY SOFTWARE
            </span>
            <p className="text-sm sm:text-base font-medium text-[#141413]">
              {project.softwareUsed.slice(0, 2).join(", ")}
            </p>
          </div>
        </div>

        {/* Major Hero Image Showcase */}
        <div className="w-full">
          <ArchitecturalImage
            src={project.coverImage.url}
            alt={project.coverImage.alt}
            caption={project.coverImage.caption}
            aspectRatio={project.coverImage.aspectRatio}
            type={project.coverImage.type}
            projectNumber={project.number}
            projectTitle={project.title}
            priority={true}
          />
        </div>
      </div>
    </section>
  );
}
