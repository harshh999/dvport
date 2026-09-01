import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "between";
  className?: string;
}

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  align = "between",
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("w-full mb-12 sm:mb-16 md:mb-20", className)}>
      {/* Top Eyebrow row */}
      <div className="flex items-center justify-between font-mono text-xs tracking-widest text-[#686660] uppercase border-b border-[#E5E1D7] pb-3 mb-6 sm:mb-8">
        <div className="flex items-center gap-2.5">
          {number && <span className="text-[#857B6E] font-medium">[ {number} ]</span>}
          <span>{eyebrow || "SECTION"}</span>
        </div>
        <span className="text-[10px] text-[#8E8B83] hidden sm:inline-block tracking-widest">
          INTERIOR DESIGN PRACTICE
        </span>
      </div>

      {/* Main Title and Optional Description */}
      {align === "between" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#141413] tracking-tight leading-[1.1]">
              {title}
            </h2>
          </div>
          {description && (
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
                {description}
              </p>
            </div>
          )}
        </div>
      ) : align === "center" ? (
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#141413] tracking-tight leading-[1.15] mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
              {description}
            </p>
          )}
        </div>
      ) : (
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#141413] tracking-tight leading-[1.15] mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-sm sm:text-base text-[#686660] font-sans leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
