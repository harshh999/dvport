"use client";

import { useState } from "react";
import Image from "next/image";
import { User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageLightbox from "@/components/ui/ImageLightbox";

interface PortraitProps {
  src?: string;
  className?: string;
}

export default function PortraitPlaceholder({ src, className }: PortraitProps) {
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const hasRealImage = Boolean(src && !imageError);

  return (
    <>
      <div
        onClick={() => {
          if (hasRealImage) setLightboxOpen(true);
        }}
        className={cn(
          "group relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] aspect-[4/5] overflow-hidden rounded-2xl bg-[#F4F1EA] border border-[#E5E1D7] shadow-xs",
          hasRealImage && "cursor-zoom-in",
          className
        )}
      >
        {hasRealImage && src ? (
          <Image
            src={src}
            alt="Devashree Vaid — Interior Designer"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 420px"
            onError={() => setImageError(true)}
            className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />
        ) : (
        /* Editorial Stylized Designer Portrait Placeholder */
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7 select-none bg-[#F5F2EB]">
          {/* Subtle architectural background texture */}
          <div className="absolute inset-0 architectural-grid opacity-50 pointer-events-none" />
          <div className="absolute inset-0 blueprint-dot-grid opacity-30 pointer-events-none" />

          {/* Registration Marks */}
          <span className="absolute top-2 left-2 text-[10px] font-mono text-[#8E8B83]">+</span>
          <span className="absolute top-2 right-2 text-[10px] font-mono text-[#8E8B83]">+</span>
          <span className="absolute bottom-2 left-2 text-[10px] font-mono text-[#8E8B83]">+</span>
          <span className="absolute bottom-2 right-2 text-[10px] font-mono text-[#8E8B83]">+</span>

          {/* Top Identifier */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#E5E1D7] pb-2.5 font-mono text-[10px] tracking-widest text-[#686660] uppercase">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#857B6E]" />
              DEVASHREE VAID
            </span>
            <span>PORTRAIT [ 01 ]</span>
          </div>

          {/* Center Graphic */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#D4CFCA] bg-white/50 flex items-center justify-center mb-4">
              <User className="w-10 h-10 sm:w-12 sm:h-12 text-[#857B6E] stroke-[1.2]" />
              <div className="absolute -inset-2 rounded-full border border-dashed border-[#DDD8CE] animate-[spin_40s_linear_infinite]" />
            </div>

            <p className="font-serif text-xl sm:text-2xl text-[#141413] tracking-wide mb-1">
              Devashree Vaid
            </p>
            <p className="text-xs font-mono uppercase tracking-widest text-[#686660] mb-3">
              Interior Designer • 22 Yrs
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 border border-[#E5E1D7] text-[10px] font-mono text-[#857B6E] tracking-widest uppercase">
              <Sparkles className="w-3 h-3 text-[#857B6E]" />
              <span>DESIGNER PORTRAIT PLACEHOLDER</span>
            </div>
          </div>

          {/* Bottom Specifications */}
          <div className="relative z-10 border-t border-[#E5E1D7] pt-2.5 font-mono text-[9px] text-[#8E8B83] flex items-center justify-between uppercase">
            <span>NAVRACHNA UNIV • B.DES</span>
            <span>RATIO 4:5</span>
          </div>
        </div>
      )}
      </div>

      {hasRealImage && src && (
        <ImageLightbox
          src={src}
          alt="Devashree Vaid — Interior Designer"
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
