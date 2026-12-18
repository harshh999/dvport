import { ProjectCaseStudy as ProjectCaseStudyData } from "@/data/projects";

interface ProjectCaseStudyProps {
  caseStudy: ProjectCaseStudyData;
}

/**
 * Renders a concise, minimalist editorial case-study overview below the project gallery.
 */
export default function ProjectCaseStudy({ caseStudy }: ProjectCaseStudyProps) {
  const narrativeSections = [
    { index: "01", ...caseStudy.overview },
    { index: "02", ...caseStudy.designChallenge },
    { index: "03", ...caseStudy.designApproach },
  ];

  return (
    <section className="pt-12 sm:pt-16 space-y-12 sm:space-y-16">
      {/* 01–03: Overview, Challenge & Design Approach */}
      {narrativeSections.map((section) => (
        <div
          key={section.index}
          className="border-t border-[#E5E1D7] pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
              {section.index}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] tracking-tight leading-snug">
              {section.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-[#686660] font-sans leading-relaxed max-w-2xl">
              {section.text}
            </p>
          </div>
        </div>
      ))}

      {/* 04: The Design Solution & Key Features */}
      <div className="border-t border-[#E5E1D7] pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-2">
          <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
            04
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] tracking-tight leading-snug">
            {caseStudy.designSolution.heading}
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <p className="text-base sm:text-lg text-[#686660] font-sans leading-relaxed max-w-2xl">
            {caseStudy.designSolution.text}
          </p>

          <div className="space-y-4 pt-6 border-t border-[#E5E1D7] max-w-2xl">
            <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
              Key Features
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
              {caseStudy.keyFeatures.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#141413] font-sans leading-relaxed"
                >
                  <span className="font-mono text-xs text-[#857B6E] mt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 05: Material & Construction */}
      <div className="border-t border-[#E5E1D7] pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-2">
          <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
            05
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] tracking-tight leading-snug">
            {caseStudy.materials.heading}
          </h2>
        </div>

        <div className="lg:col-span-8">
          <p className="text-base sm:text-lg text-[#686660] font-sans leading-relaxed max-w-2xl">
            {caseStudy.materials.text}
          </p>
        </div>
      </div>

      {/* 06: Closing Design Intent Statement */}
      <div className="border-t border-[#E5E1D7] pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-2">
          <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
            06
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] tracking-tight leading-snug">
            {caseStudy.designIntent.heading}
          </h2>
        </div>

        <div className="lg:col-span-8">
          <p className="font-serif text-xl sm:text-2xl text-[#141413] font-normal leading-relaxed max-w-2xl">
            {caseStudy.designIntent.text}
          </p>
        </div>
      </div>
    </section>
  );
}
