import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, getNextProject, projectsData } from "@/data/projects";
import ArchitecturalImage from "@/components/ui/ArchitecturalImage";
import NextProject from "@/components/project/NextProject";
import ProjectCaseStudy from "@/components/project/ProjectCaseStudy";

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

  // Use project subtitle when a structured caseStudy is present, otherwise keep existing editorial intro
  const shortDescription = project.caseStudy
    ? project.subtitle
    : `${project.summary} ${project.concept.narrative}`;

  const spanMap: Record<string, string> = {
    "col-span-12": "md:col-span-12",
    "col-span-8": "md:col-span-8",
    "col-span-6": "md:col-span-6",
    "col-span-4": "md:col-span-4",
    "col-span-2": "md:col-span-2",
    "col-span-1": "md:col-span-1",
  };

  return (
    <main className="pt-24 sm:pt-36 pb-20 sm:pb-36 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-16 space-y-8 sm:space-y-14">
        {/* Top Header: Breadcrumb & Number */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D7] pb-4 font-mono text-xs text-[#8E8B83] uppercase">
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

          <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#141413] tracking-tight leading-[1.1] sm:leading-[1.08] break-words">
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
        {/* Visual Showcase: Structured Sections (when defined) or Default Editorial Gallery */}
        {project.gallerySections ? (
          <div className="space-y-14 sm:space-y-20 pt-4">
            {/* Render cover image at top if not already included in gallerySections */}
            {!project.gallerySections.some((sec) =>
              sec.images.some((img) => img.url === project.coverImage.url)
            ) && (
              <div className={project.coverImage.aspectRatio === "4/5" ? "max-w-md" : "max-w-3xl"}>
                <ArchitecturalImage
                  src={project.coverImage.url}
                  alt={project.coverImage.alt}
                  caption={project.coverImage.caption}
                  aspectRatio={project.coverImage.aspectRatio}
                  type={project.coverImage.type}
                  projectTitle={project.title}
                  showOverlayInfo={false}
                  priority={true}
                />
              </div>
            )}

            {project.gallerySections.map((section, secIdx) => {
              const allFullWidth =
                section.images.length > 0 &&
                section.images.every((img) => img.span === "col-span-12");

              return (
                <section
                  key={section.id}
                  className={
                    secIdx === 0
                      ? "space-y-6 sm:space-y-8"
                      : "border-t border-[#E5E1D7] pt-10 sm:pt-14 space-y-6 sm:space-y-8"
                  }
                >
                  {/* Main Section Header */}
                  <div className="space-y-3 max-w-3xl">
                    <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#857B6E] bg-[#F5F2EB] border border-[#E5E1D7] px-2.5 py-0.5 rounded-full">
                      Section {section.number}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#141413] tracking-tight leading-tight">
                      {section.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
                      {section.description}
                    </p>
                  </div>

                  {/* Hierarchical Subsections & Media Container */}
                  <div className="pl-0 sm:pl-6 sm:border-l sm:border-[#E5E1D7] space-y-8">
                    {/* Optional Structured Process Subsections */}
                    {section.processStages && section.processStages.length > 0 && (
                      <div className="space-y-4 max-w-5xl">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                          {section.processStages.map((stage, sIdx) => (
                            <div
                              key={sIdx}
                              className="space-y-2.5 rounded-xl bg-[#F5F2EB]/70 border border-[#E5E1D7] p-4 sm:p-5"
                            >
                              <div className="flex items-center justify-between border-b border-[#E5E1D7] pb-2">
                                <h3 className="font-sans font-medium text-sm sm:text-base text-[#141413]">
                                  {stage.title}
                                </h3>
                                <span className="font-mono text-[10px] text-[#8E8B83]">
                                  {section.number}.{sIdx + 1}
                                </span>
                              </div>
                              <ul className="space-y-1.5">
                                {stage.items.map((item, iIdx) => (
                                  <li
                                    key={iIdx}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-[#686660] font-sans"
                                  >
                                    <span className="text-[#857B6E] mt-0.5">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        {section.note && (
                          <p className="text-xs sm:text-sm text-[#686660] font-sans italic pl-3 border-l-2 border-[#857B6E]">
                            {section.note}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Optional Subsections (hierarchical sub-galleries) */}
                    {section.subsections && section.subsections.length > 0 ? (
                      <div className="space-y-10 sm:space-y-12">
                        {section.subsections.map((sub, subIdx) => {
                          const subAllFullWidth =
                            sub.images.length > 0 &&
                            sub.images.every((img) => img.span === "col-span-12");
                          const subSinglePortrait =
                            sub.images.length === 1 && sub.images[0].aspectRatio === "4/5";

                          return (
                            <div
                              key={sub.id}
                              className={
                                subIdx === 0
                                  ? "space-y-5"
                                  : "border-t border-[#E5E1D7] pt-8 sm:pt-10 space-y-5"
                              }
                            >
                              <div className="space-y-1.5 max-w-2xl">
                                <div className="flex items-baseline gap-2.5">
                                  <span className="font-mono text-xs text-[#857B6E] tracking-wider">
                                    {sub.number}
                                  </span>
                                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#141413] tracking-tight">
                                    {sub.title}
                                  </h3>
                                </div>
                                {sub.description && (
                                  <p className="text-xs sm:text-sm text-[#686660] font-sans leading-relaxed">
                                    {sub.description}
                                  </p>
                                )}
                              </div>

                              <div
                                className={`grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start ${
                                  subSinglePortrait
                                    ? "max-w-md"
                                    : subAllFullWidth
                                      ? "max-w-3xl"
                                      : "max-w-5xl"
                                }`}
                              >
                                {sub.images.map((img) => {
                                  const desktopSpan = subSinglePortrait
                                    ? "md:col-span-12"
                                    : img.span
                                      ? spanMap[img.span] || img.span
                                      : "md:col-span-6";

                                  return (
                                    <div key={img.id} className={`col-span-1 ${desktopSpan} w-full`}>
                                      <ArchitecturalImage
                                        src={img.url}
                                        alt={img.alt}
                                        caption={img.caption}
                                        aspectRatio={img.aspectRatio}
                                        type={img.type}
                                        projectTitle={project.title}
                                      />
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : section.images.length > 0 ? (
                      <div
                        className={`grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start ${
                          allFullWidth ? "max-w-3xl" : "max-w-5xl"
                        }`}
                      >
                        {section.images.map((img, idx) => {
                          const desktopSpan = img.span
                            ? spanMap[img.span] || img.span
                            : "md:col-span-6";

                          return (
                            <div key={img.id} className={`col-span-1 ${desktopSpan} w-full`}>
                              <ArchitecturalImage
                                src={img.url}
                                alt={img.alt}
                                caption={img.caption}
                                aspectRatio={img.aspectRatio}
                                type={img.type}
                                projectTitle={project.title}
                                showOverlayInfo={!(secIdx === 0 && idx === 0 && section.id.includes("cover"))}
                                priority={secIdx === 0 && idx === 0}
                              />
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="max-w-3xl rounded-xl border border-dashed border-[#D4CFCA] bg-[#F5F2EB]/50 px-6 py-10 text-center">
                        <p className="text-xs sm:text-sm text-[#686660] font-sans">
                          Visuals for this section will be added shortly.
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="space-y-10 md:space-y-14 pt-6">
            {/* 1. Large Cover / Hero Image (sized proportionally for portrait vs landscape) */}
            <div className={project.coverImage.aspectRatio === "4/5" ? "max-w-md" : "max-w-3xl"}>
              <ArchitecturalImage
                src={project.coverImage.url}
                alt={project.coverImage.alt}
                caption={project.coverImage.caption}
                aspectRatio={project.coverImage.aspectRatio}
                type={project.coverImage.type}
                projectNumber={project.number}
                projectTitle={project.title}
                showOverlayInfo={false}
                priority={true}
              />
            </div>

            {/* 2-N. Dynamic Editorial Gallery Plates */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start max-w-5xl">
              {project.images.map((img, idx) => {
                const desktopSpan = img.span
                  ? spanMap[img.span] || img.span
                  : idx % 3 === 0
                    ? "md:col-span-12"
                    : "md:col-span-6";

                return (
                  <div
                    key={img.id}
                    className={`col-span-1 ${desktopSpan} w-full`}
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
        )}

        {/* Concise Portfolio Case Study Sections */}
        {project.caseStudy && <ProjectCaseStudy caseStudy={project.caseStudy} />}
      </div>

      {/* Subtle Next Project Navigation */}
      <div className="mt-24 sm:mt-32">
        <NextProject nextProject={nextProject} />
      </div>
    </main>
  );
}
