import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, getNextProject, projectsData } from "@/data/projects";
import ArchitecturalImage from "@/components/ui/ArchitecturalImage";
import NextProject from "@/components/project/NextProject";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — Devashree Vaid",
    };
  }

  return {
    title: `${project.title} — Devashree Vaid Interior Design`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  // Combine summary and brief narrative for concise 50-70 word editorial introduction
  const shortDescription = `${project.summary} ${project.concept.narrative}`;

  return (
    <main className="pt-28 sm:pt-36 pb-24 sm:pb-36 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 space-y-10 sm:space-y-14">
        {/* Top Header: Breadcrumb & Number */}
        <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-4 font-mono text-xs text-[#8E8B83] uppercase">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-[#141413] hover:text-[#857B6E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Projects</span>
          </Link>
          <span className="text-[#857B6E] font-medium">
            PROJECT [ {project.number} / 05 ]
          </span>
        </div>

        {/* Project Header: Category Tag & Full Title */}
        <div className="space-y-4 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F5F2EB] border border-[#E5E1D7] text-xs font-mono text-[#857B6E] uppercase">
            <span>{project.category}</span>
            <span>•</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#141413] tracking-tight leading-[1.08] text-balance">
            {project.title}
          </h1>
        </div>

        {/* Short Description Section (40-70 words) */}
        <div className="pt-2 border-t border-[#E5E1D7]">
          <p className="text-base sm:text-lg text-[#686660] font-sans leading-relaxed max-w-3xl">
            {shortDescription}
          </p>
        </div>

        {/* Visual Showcase: Main Focus (5-10 Editorial Images) */}
        <div className="space-y-8 md:space-y-12 pt-6">
          {/* 1. Large Cover / Hero Image */}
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

          {/* 2-N. Dynamic Editorial Gallery Plates */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {project.images.map((img, idx) => {
              const spanClass = img.span || (idx % 3 === 0 ? "col-span-12" : "col-span-6");

              return (
                <div
                  key={img.id}
                  className={`${spanClass} w-full`}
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
      </div>

      {/* Subtle Next Project Navigation */}
      <div className="mt-24 sm:mt-32">
        <NextProject nextProject={nextProject} />
      </div>
    </main>
  );
}
