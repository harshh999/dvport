"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Maximize2, Compass, Layers, Frame } from "lucide-react";
import ImageLightbox from "@/components/ui/ImageLightbox";

interface ArchitecturalImageProps {
  src?: string;
  alt: string;
  caption?: string;
  aspectRatio?: "16/9" | "4/5" | "1/1" | "21/9" | "3/2" | "4/3";
  type?: "hero" | "spatial-wide" | "detail-material" | "axonometric-plan" | "lighting-study" | "millwork-joinery" | "perspective";
  projectNumber?: string;
  projectTitle?: string;
  priority?: boolean;
  className?: string;
  showOverlayInfo?: boolean;
  enableLightbox?: boolean;
}

export default function ArchitecturalImage({
  src,
  alt,
  caption,
  aspectRatio = "16/9",
  type = "perspective",
  projectNumber,
  projectTitle,
  priority = false,
  className,
  showOverlayInfo = true,
  enableLightbox = true,
}: ArchitecturalImageProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Aspect ratio class mapping
  const aspectClassMap = {
    "16/9": "aspect-[16/9]",
    "4/5": "aspect-[4/5]",
    "1/1": "aspect-square",
    "21/9": "aspect-[21/9]",
    "3/2": "aspect-[3/2]",
    "4/3": "aspect-[4/3]",
  };

  const typeLabelMap = {
    hero: "Primary Spatial View",
    "spatial-wide": "Spatial Atmosphere",
    "detail-material": "Materiality & Texture",
    "axonometric-plan": "Axonometric & Plan",
    "lighting-study": "Lighting & Daylight Study",
    "millwork-joinery": "Bespoke Millwork Detail",
    perspective: "Perspective Frame",
  };

  const hasValidRealImage = src && !imageError && !src.includes("placeholder");

  const canOpenLightbox = Boolean(hasValidRealImage && enableLightbox);

  return (
    <>
      <figure className={cn("group relative w-full", className)}>
        <div
          onClick={() => {
            if (canOpenLightbox) setLightboxOpen(true);
          }}
          className={cn(
            "relative w-full overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#F2EFEB] transition-all duration-700",
            aspectClassMap[aspectRatio] || "aspect-[16/9]",
            canOpenLightbox && "cursor-zoom-in"
          )}
        >
        {/* If a real valid image exists */}
        {hasValidRealImage ? (
          <>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px)"
              priority={priority}
              onLoad={() => setIsLoaded(true)}
              onError={() => setImageError(true)}
              className={cn(
                "object-cover object-center transition-all duration-1000 ease-out group-hover:scale-[1.03]",
                isLoaded ? "opacity-100 filter-none" : "opacity-0 blur-sm"
              )}
            />
            {/* Subtle light vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </>
        ) : (
          /* Neutral Architectural Blueprint / Plate Placeholder */
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 bg-[#F4F1EA] text-[#141413] select-none">
            {/* Background Architectural Grid Lines */}
            <div className="absolute inset-0 architectural-grid opacity-60 pointer-events-none" />
            <div className="absolute inset-0 blueprint-dot-grid opacity-30 pointer-events-none" />

            {/* Corner Registration Marks */}
            <span className="absolute top-2 left-2 text-[10px] font-mono text-[#8E8B83]">+</span>
            <span className="absolute top-2 right-2 text-[10px] font-mono text-[#8E8B83]">+</span>
            <span className="absolute bottom-2 left-2 text-[10px] font-mono text-[#8E8B83]">+</span>
            <span className="absolute bottom-2 right-2 text-[10px] font-mono text-[#8E8B83]">+</span>

            {/* Top Bar: Plate Metadata */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#686660] uppercase border-b border-[#E5E1D7] pb-3">
              <div className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#857B6E]" />
                <span>{projectNumber ? `PLATE [ ${projectNumber} ]` : "ARCHITECTURAL VISUAL"}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] bg-white/70 border border-[#E5E1D7] rounded">
                  {aspectRatio}
                </span>
                <span className="text-[#8E8B83]">{typeLabelMap[type] || "Case Study Slot"}</span>
              </div>
            </div>

            {/* Center: Abstract Architectural Line Geometry */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center px-4 py-6">
              <div className="relative mb-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#D4CFCA] flex items-center justify-center bg-white/40 shadow-xs">
                {type === "axonometric-plan" ? (
                  <Layers className="w-6 h-6 sm:w-7 sm:h-7 text-[#857B6E] stroke-[1.25]" />
                ) : type === "detail-material" ? (
                  <Frame className="w-6 h-6 sm:w-7 sm:h-7 text-[#857B6E] stroke-[1.25]" />
                ) : type === "lighting-study" ? (
                  <Compass className="w-6 h-6 sm:w-7 sm:h-7 text-[#857B6E] stroke-[1.25]" />
                ) : (
                  <Maximize2 className="w-6 h-6 sm:w-7 sm:h-7 text-[#857B6E] stroke-[1.25]" />
                )}
                <div className="absolute -inset-1.5 rounded-full border border-dashed border-[#DDD8CE] animate-[spin_60s_linear_infinite]" />
              </div>

              {projectTitle && (
                <p className="font-serif text-lg sm:text-xl font-normal text-[#141413] tracking-wide mb-1">
                  {projectTitle}
                </p>
              )}
              <p className="text-xs font-mono text-[#686660] max-w-sm uppercase tracking-wide">
                {alt}
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono tracking-widest text-[#857B6E] bg-white/80 border border-[#E5E1D7]">
                <span>ASSET SLOT // HIGH-RES PHOTOGRAPHY</span>
              </div>
            </div>

            {/* Bottom Bar: Coordinates & Scale */}
            <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#8E8B83] border-t border-[#E5E1D7] pt-2">
              <span>SCALE 1:1 INT</span>
              <span className="hidden sm:inline">PROPORTION {aspectRatio}</span>
              <span>DEVASHREE VAID PORTFOLIO</span>
            </div>
          </div>
        )}
      </div>

      {/* Optional Editorial Caption underneath */}
      {caption && showOverlayInfo && (
        <figcaption className="mt-2.5 px-1 text-xs sm:text-[13px] text-[#686660] font-sans">
          <p className="leading-relaxed">{caption}</p>
        </figcaption>
      )}
    </figure>

    {hasValidRealImage && src && (
      <ImageLightbox
        src={src}
        alt={alt}
        caption={showOverlayInfo ? caption : undefined}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    )}
    </>
  );
}
