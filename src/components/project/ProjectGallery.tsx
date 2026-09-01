"use client";

import { useEffect, useRef } from "react";
import { registerGSAP, gsap, ScrollTrigger } from "@/lib/gsap";
import ArchitecturalImage from "@/components/ui/ArchitecturalImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { Project } from "@/data/projects";

interface ProjectGalleryProps {
  project: Project;
}

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const galleryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const galleryItems = gsap.utils.toArray<HTMLElement>(".gallery-plate");
      galleryItems.forEach((item) => {
        gsap.from(item, {
          y: 35,
          opacity: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });
    }, galleryRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <section
      ref={galleryRef}
      className="py-20 sm:py-28 md:py-36 px-6 sm:px-10 md:px-16 bg-[#F5F3EC] border-t border-[#E5E1D7]"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        <SectionHeading
          number="05"
          eyebrow="VISUAL DOCUMENTATION"
          title="Case Study Showcase"
          description={`Comprehensive visual plates for ${project.title} capturing spatial atmospheres, lighting studies, material joints, and custom millwork.`}
        />

        {/* Dynamic Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {project.images.map((img, idx) => {
            // Determine column span from item or rhythmic calculation
            const spanClass = img.span || (idx % 3 === 0 ? "col-span-12" : "col-span-6");

            return (
              <div
                key={img.id}
                className={`gallery-plate ${spanClass} w-full`}
              >
                <ArchitecturalImage
                  src={img.url}
                  alt={img.alt}
                  caption={img.caption}
                  aspectRatio={img.aspectRatio}
                  type={img.type}
                  projectNumber={`${project.number}.${idx + 1}`}
                  projectTitle={project.title}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
