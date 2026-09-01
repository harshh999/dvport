"use client";

import { profileData } from "@/data/profile";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-[#141413] text-[#FBFBFA] pt-12 sm:pt-16 pb-8 px-6 sm:px-10 md:px-16 border-t border-[#2C2B27] scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Main 2-Column Compact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Eyebrow, Headline, Description */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#8E8B83] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#857B6E]" />
              <span>INTERIOR DESIGN PORTFOLIO</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal leading-snug tracking-tight text-[#FBFBFA]">
              Thoughtful spaces, shaped with intention.
            </h2>
            <p className="text-xs sm:text-sm text-[#8E8B83] font-sans max-w-xl leading-relaxed">
              Exploring material, light, proportion, and the quiet details that make a space feel considered.
            </p>
          </div>

          {/* Right Column: Direct Correspondence */}
          <div className="lg:col-span-5 space-y-4 lg:pl-8 lg:border-l border-[#2C2B27]">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#8E8B83]">
              DIRECT CORRESPONDENCE
            </p>
            <div className="space-y-2.5 font-sans text-sm sm:text-base text-[#DDD8CE]">
              <div>
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="group inline-flex items-center gap-2 font-serif text-lg text-[#FBFBFA] hover:text-[#C9BEAC] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#857B6E]" />
                  <span>{profileData.contact.email}</span>
                </a>
              </div>

              <div>
                <a
                  href={`tel:${profileData.contact.phone}`}
                  className="group inline-flex items-center gap-2 font-mono text-sm text-[#DDD8CE] hover:text-[#C9BEAC] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#857B6E]" />
                  <span>{profileData.contact.formattedPhone}</span>
                </a>
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#8E8B83] pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#857B6E]" />
                <span>Ahmedabad, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Bottom Bar */}
        <div className="pt-6 border-t border-[#2C2B27] flex items-center justify-between font-mono text-[11px] text-[#8E8B83]">
          <p>© 2026 Devashree Vaid</p>
          <p>Ahmedabad, India</p>
        </div>
      </div>
    </footer>
  );
}
