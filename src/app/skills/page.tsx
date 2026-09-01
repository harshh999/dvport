import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cpu, Layers, Compass, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";
import { skillCategories, designMethodology, coreSkillsList } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills & Technical Software — Devashree Vaid",
  description: "Interior design capabilities, technical software mastery (AutoCAD, SketchUp, Enscape, Photoshop), and spatial realization methodology.",
};

export default function SkillsPage() {
  return (
    <main className="pt-36 sm:pt-44 md:pt-48 pb-24 sm:pb-36 px-6 sm:px-10 md:px-16 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28">
        {/* Page Header */}
        <SectionHeading
          number="02"
          eyebrow="CAPABILITIES & SOFTWARE TOOLS"
          title="Skills & Technical Proficiency"
          description="A rigorous balance of conceptual vision, 3D photorealistic rendering, and precise construction documentation."
        />

        {/* Section 1: Software Tools Editorial List */}
        <section className="space-y-8">
          <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase tracking-widest border-b border-[#E5E1D7] pb-3">
            <span className="flex items-center gap-2 text-[#141413]">
              <Cpu className="w-4 h-4 text-[#857B6E]" />
              SOFTWARE
            </span>
            <span>PROFICIENCY</span>
          </div>

          <div className="divide-y divide-[#E5E1D7] border-b border-[#E5E1D7]">
            {profileData.software.map((tool, idx) => (
              <div
                key={idx}
                className="group py-5 sm:py-6 flex flex-col justify-center transition-all duration-300 hover:pl-2"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-mono text-xs text-[#8E8B83] shrink-0">
                      {`0${idx + 1}`}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-4xl text-[#141413] font-normal group-hover:text-[#857B6E] transition-colors leading-tight">
                      {tool.name}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-wider shrink-0">
                    {tool.level.toUpperCase()}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-sans text-[#686660] pt-1 pl-7 sm:pl-9">
                  {tool.category} — {tool.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Detailed Capabilities Categories */}
        <section className="space-y-10 pt-10 border-t border-[#E5E1D7]">
          <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase border-b border-[#E5E1D7] pb-3">
            <span className="flex items-center gap-2 text-[#141413]">
              <Layers className="w-4 h-4 text-[#857B6E]" />
              CORE DESIGN DISCIPLINES
            </span>
            <span>SPECIALIZATIONS</span>
          </div>

          <div className="space-y-10">
            {skillCategories.map((cat, cIdx) => (
              <div
                key={cIdx}
                className="bg-[#FBFBFA] border border-[#E5E1D7] p-8 sm:p-10 space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-[#E5E1D7] pb-4">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#857B6E]">
                      CATEGORY [ 0{cIdx + 1} ]
                    </span>
                    <h3 className="font-serif text-3xl text-[#141413]">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8E8B83]">
                    {cat.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#686660] font-sans max-w-3xl leading-relaxed">
                  {cat.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  {cat.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="bg-[#F5F3EC] p-5 border border-[#E5E1D7] space-y-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#857B6E]" />
                        <h4 className="font-serif text-lg text-[#141413]">
                          {item.name}
                        </h4>
                      </div>
                      <p className="font-mono text-[10px] text-[#857B6E] uppercase tracking-wider">
                        Focus: {item.focus}
                      </p>
                      <p className="text-xs text-[#686660] font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Design Methodology Sequence */}
        <section className="space-y-10 pt-10 border-t border-[#E5E1D7]">
          <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase border-b border-[#E5E1D7] pb-3">
            <span className="flex items-center gap-2 text-[#141413]">
              <Compass className="w-4 h-4 text-[#857B6E]" />
              DESIGN METHODOLOGY
            </span>
            <span>FOUR-STAGE PROCESS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {designMethodology.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#F5F3EC] border border-[#E5E1D7] p-6 space-y-4 relative flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xl font-medium text-[#857B6E]">
                    {step.step}
                  </span>
                  <h4 className="font-serif text-2xl text-[#141413]">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#686660] font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E1D7] font-mono text-[10px] text-[#8E8B83] uppercase">
                  PHASE {step.step} / 04
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Action */}
        <div className="pt-10 border-t border-[#E5E1D7] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-2xl text-[#141413]">
              Ready to view these skills applied?
            </h3>
            <p className="text-xs font-mono text-[#686660]">
              Browse the 05 curated project case studies with full architectural documentation.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] text-[#FBFBFA] font-mono text-xs uppercase tracking-widest hover:bg-[#3A3935] transition-colors"
          >
            <span>View 05 Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
