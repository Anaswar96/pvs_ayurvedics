import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Leaf, ShieldCheck, MapPin } from "lucide-react";
import { WebsiteSection } from "@/lib/types";

interface KeralaHeritageProps {
  section?: WebsiteSection;
}

export default function KeralaHeritage({ section }: KeralaHeritageProps) {
  if (section && !section.is_visible) return null;

  const subtitle = section?.subtitle || "OUR HERITAGE";
  const rawTitle = section?.title?.trim();
  const rawContent = section?.content?.trim();
  const title =
    !rawTitle ||
    rawTitle === "Wellness Rooted in Kerala" ||
    rawTitle === "Wellness, rooted in Kerala."
      ? "കേരളീയ പാരമ്പര്യത്തിൽ വേരൂന്നിയ സൗഖ്യം"
      : rawTitle;
  const content =
    !rawContent ||
    rawContent ===
      "A calm, welcoming environment where traditional Ayurvedic principles meet modern care." ||
    rawContent ===
      "A calm, welcoming environment where traditional Kerala Ayurvedic principles meet thoughtful modern physician care."
      ? "പരമ്പരാഗത ആയുർവേദ തത്വങ്ങളും ആധുനിക പരിചരണവും ഒത്തുചേരുന്ന ശാന്തവും സ്നേഹപൂർണ്ണവുമായ അന്തരീക്ഷം."
      : rawContent;
  const ctaUrl = section?.cta_url || "/about#heritage";
  const rawImage = section?.image_url;
  const hasPhoto = Boolean(rawImage && !rawImage.endsWith(".svg"));

  return (
    <Link
      href={ctaUrl}
      className="relative rounded-2xl overflow-hidden shadow-[0_12px_32px_-16px_rgba(13,59,39,0.12)] border border-[#0d3b27]/12 hover:border-[#0d3b27]/30 bg-white text-[#0d3b27] min-h-[320px] sm:min-h-[360px] flex flex-col justify-between p-7 sm:p-10 group transition-all duration-300 h-full"
    >
      {/* Optional admin-uploaded real photo background (skips crude placeholder SVG) */}
      {hasPhoto && rawImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={rawImage}
            alt="Ayurvedic Wellness Rooted in Kerala"
            fill
            className="object-cover opacity-15 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/85 to-[#edf3ee]/90" />
        </div>
      )}

      {/* Subtle architectural botanical backdrop accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 w-56 h-56 rounded-full bg-[#edf3ee]/80 blur-2xl z-0"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-emerald-800">
          {subtitle}
        </span>
        <span className="w-10 h-10 rounded-full bg-[#edf3ee] border border-[#0d3b27]/10 text-[#0d3b27] flex items-center justify-center">
          <Leaf className="w-4 h-4" strokeWidth={1.6} />
        </span>
      </div>

      {/* Center Content */}
      <div className="relative z-10 space-y-4 my-6">
        <div className="w-10 h-[1.5px] bg-[#b38f4d]" />
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif-ayur text-[#0d3b27] leading-snug malayalam-text">
          {title}
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed max-w-lg font-normal malayalam-text">
          {content}
        </p>

        {/* Clean Heritage Pillars */}
        <div className="pt-2 flex flex-wrap gap-2.5 text-[11px] font-medium text-[#0d3b27]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#edf3ee] border border-[#0d3b27]/10">
            <MapPin className="w-3.5 h-3.5 text-emerald-800" />
            <span>Manjeri, Kerala</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#edf3ee] border border-[#0d3b27]/10">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-800" />
            <span>Classical Decoctions</span>
          </span>
        </div>
      </div>

      {/* Bottom Action Strip */}
      <div className="relative z-10 flex items-center justify-between pt-5 border-t border-[#0d3b27]/10">
        <span className="text-xs sm:text-sm font-semibold text-[#0d3b27] group-hover:text-[#165b33] transition-colors">
          Discover Our Story &amp; Heritage
        </span>
        <span className="w-10 h-10 rounded-full border border-[#0d3b27]/20 bg-[#fcfbf7] text-[#0d3b27] flex items-center justify-center transition-all duration-300 group-hover:bg-[#0d3b27] group-hover:text-white group-hover:border-[#0d3b27]">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
