"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUpRight, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    typology: "Residential",
    location: "",
    message: "",
  });

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mailto fallback generator with prefilled subject and body
    const subject = encodeURIComponent(`Project Inquiry: ${formData.typology} — ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Typology: ${formData.typology}\nLocation: ${formData.location}\n\nProject Scope & Message:\n${formData.message}`
    );
    window.location.href = `mailto:${profileData.contact.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <main className="pt-28 sm:pt-36 pb-24 sm:pb-36 px-6 sm:px-10 md:px-16 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28">
        {/* Page Header */}
        <SectionHeading
          number="04"
          eyebrow="COMMISSIONS & INQUIRIES"
          title="Let's create something thoughtful."
          description="Devashree Vaid accepts select residential, commercial, and architectural spatial commissions. Reach out directly to initiate dialogue."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact & Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                DIRECT CHANNELS
              </span>
              <p className="text-sm text-[#686660] font-sans">
                For prompt replies, direct phone or email contact is recommended.
              </p>
            </div>

            {/* Email Card */}
            <div className="bg-[#F5F3EC] border border-[#E5E1D7] p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase">
                <span className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#857B6E]" />
                  EMAIL ADDRESS
                </span>
                <button
                  onClick={() => copyToClipboard(profileData.contact.email, "email")}
                  className="hover:text-[#141413] flex items-center gap-1 transition-colors text-[11px]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="group flex items-center justify-between font-serif text-xl sm:text-2xl text-[#141413] hover:text-[#857B6E] transition-colors"
              >
                <span className="break-all">{profileData.contact.email}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Phone Card */}
            <div className="bg-[#F5F3EC] border border-[#E5E1D7] p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-[#8E8B83] uppercase">
                <span className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#857B6E]" />
                  PHONE / WHATSAPP
                </span>
                <button
                  onClick={() => copyToClipboard(profileData.contact.phone, "phone")}
                  className="hover:text-[#141413] flex items-center gap-1 transition-colors text-[11px]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`tel:${profileData.contact.phone}`}
                className="group flex items-center justify-between font-mono text-xl sm:text-2xl text-[#141413] hover:text-[#857B6E] transition-colors"
              >
                <span>{profileData.contact.formattedPhone}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Location & Status Info */}
            <div className="bg-[#FBFBFA] border border-[#E5E1D7] p-6 space-y-4 font-mono text-xs text-[#686660]">
              <div className="flex items-center gap-2.5 text-[#141413]">
                <MapPin className="w-4 h-4 text-[#857B6E]" />
                <span className="font-medium">Vadodara / Ahmedabad, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#857B6E]" />
                <span>IST (UTC+5:30) • Response within 24–48 hours</span>
              </div>
              <p className="text-[11px] text-[#8E8B83] pt-2 border-t border-[#E5E1D7]">
                {profileData.contact.availability}
              </p>
            </div>
          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F4F1EA] border border-[#E5E1D7] p-8 sm:p-12">
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest block">
                  PROJECT SPECIFICATION FORM
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#141413]">
                  Tell me about your space.
                </h3>
              </div>

              {formSubmitted ? (
                <div className="p-8 bg-[#FBFBFA] border border-[#857B6E] text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5F2EB] text-[#857B6E] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-2xl text-[#141413]">
                    Opening Mail Client...
                  </h4>
                  <p className="text-xs font-mono text-[#686660]">
                    Your inquiry details have been composed. If your mail client didn&apos;t trigger automatically, please email devashreevaid29@gmail.com directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#686660]">
                      Your Name / Client Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FBFBFA] border border-[#E5E1D7] px-4 py-3 text-sm text-[#141413] focus:outline-hidden focus:border-[#141413] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#686660]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. anand@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FBFBFA] border border-[#E5E1D7] px-4 py-3 text-sm text-[#141413] focus:outline-hidden focus:border-[#141413] transition-colors"
                    />
                  </div>

                  {/* Typology & Location Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#686660]">
                        Project Typology
                      </label>
                      <select
                        value={formData.typology}
                        onChange={(e) => setFormData({ ...formData, typology: e.target.value })}
                        className="w-full bg-[#FBFBFA] border border-[#E5E1D7] px-4 py-3 text-sm text-[#141413] focus:outline-hidden focus:border-[#141413] transition-colors"
                      >
                        <option value="Residential Sanctuary">Residential Sanctuary</option>
                        <option value="Commercial / Studio">Commercial / Studio</option>
                        <option value="Hospitality & Dining">Hospitality & Dining</option>
                        <option value="Bespoke Spatial Consulting">Bespoke Spatial Consulting</option>
                        <option value="Other Typology">Other Typology</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#686660]">
                        Location / City
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Vadodara, Gujarat"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-[#FBFBFA] border border-[#E5E1D7] px-4 py-3 text-sm text-[#141413] focus:outline-hidden focus:border-[#141413] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#686660]">
                      Spatial Scope, Vision & Timeline *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Briefly describe your space, area in sq.ft, anticipated timeline, and design aspirations..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#FBFBFA] border border-[#E5E1D7] px-4 py-3 text-sm text-[#141413] focus:outline-hidden focus:border-[#141413] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#141413] text-[#FBFBFA] font-mono text-xs uppercase tracking-widest hover:bg-[#3A3935] transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                  >
                    <span>Send Project Inquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
