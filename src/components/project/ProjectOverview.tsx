import { Project } from "@/data/projects";
import { Layers, Sparkles, CheckCircle2 } from "lucide-react";

interface ProjectOverviewProps {
  project: Project;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="py-16 sm:py-24 px-6 sm:px-10 md:px-16 bg-[#FBFBFA] border-t border-[#E5E1D7]">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative & Concept */}
          <div className="lg:col-span-7 space-y-10">
            {/* Project Narrative */}
            <div className="space-y-4">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                01 / SPATIAL NARRATIVE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#141413] leading-snug font-normal">
                {project.concept.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#686660] font-sans leading-relaxed">
                {project.description}
              </p>
              <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
                {project.concept.narrative}
              </p>
            </div>

            {/* Design Intent Key Points */}
            <div className="space-y-4 pt-4 border-t border-[#E5E1D7]">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                KEY ARCHITECTURAL DECISIONS
              </span>
              <div className="space-y-3">
                {project.concept.keyPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#857B6E] mt-0.5">
                      [ 0{idx + 1} ]
                    </span>
                    <p className="text-sm sm:text-base text-[#141413] font-sans">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Scope of Work */}
            <div className="space-y-3 pt-4 border-t border-[#E5E1D7]">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                SCOPE OF INVOLVEMENT
              </span>
              <div className="flex flex-wrap gap-2">
                {project.scope.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F5F2EB] border border-[#E5E1D7] text-xs font-sans text-[#141413]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#857B6E]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Spatial Strategy, Materiality & Color Palette */}
          <div className="lg:col-span-5 space-y-8 bg-[#F4F1EA] p-6 sm:p-8 border border-[#E5E1D7]">
            {/* Spatial Strategy */}
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                02 / SPATIAL STRATEGY
              </span>
              <p className="text-sm font-sans text-[#686660] leading-relaxed">
                {project.spatialStrategy}
              </p>
            </div>

            {/* Materiality Table */}
            <div className="space-y-4 pt-4 border-t border-[#E5E1D7]">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                03 / MATERIAL SELECTION
              </span>
              <div className="space-y-3">
                {project.materials.map((mat, idx) => (
                  <div key={idx} className="space-y-1 bg-white/70 p-3 border border-[#E5E1D7]">
                    <p className="font-medium text-xs font-mono text-[#141413] uppercase tracking-wide">
                      {mat.name}
                    </p>
                    <p className="text-xs text-[#686660] font-sans">
                      {mat.application}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Color Palette Chips */}
            <div className="space-y-3 pt-4 border-t border-[#E5E1D7]">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                04 / TONAL PALETTE
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {project.palette.map((color, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-2 bg-white/80 border border-[#E5E1D7]"
                  >
                    <div
                      className="w-6 h-6 rounded-xs border border-black/10 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="overflow-hidden">
                      <p className="text-[11px] font-mono text-[#141413] truncate">
                        {color.name}
                      </p>
                      <p className="text-[10px] font-mono text-[#8E8B83]">
                        {color.hex}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
