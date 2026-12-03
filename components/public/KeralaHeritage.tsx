import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WebsiteSection } from "@/lib/types";

interface KeralaHeritageProps {
  section?: WebsiteSection;
}

export default function KeralaHeritage({ section }: KeralaHeritageProps) {
  if (section && !section.is_visible) return null;

  const subtitle = section?.subtitle || "OUR HERITAGE";
  const title = section?.title || "Wellness, rooted in Kerala.";
  const content =
    section?.content ||
    "A calm, welcoming environment where traditional Kerala Ayurvedic principles meet modern care.";
  const ctaUrl = section?.cta_url || "/about#heritage";
  const imageSrc = section?.image_url || "/images/kerala-heritage.svg";

  return (
    <Link
      href={ctaUrl}
      className="relative rounded-xl overflow-hidden shadow-md border border-[#0d3b27]/15 bg-[#0d3b27] text-white min-h-[320px] sm:min-h-[380px] flex flex-col justify-between p-6 sm:p-8 group block"
    >
      {/* Background visual with subtle zoom on hover */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt="Ayurvedic Wellness Rooted in Kerala"
          fill
          className="object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#072213]/95 via-[#072213]/45 to-[#072213]/30" />
      </div>

      {/* Top Eyebrow */}
      <div className="relative z-10">
        <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-emerald-200/90">
          {subtitle}
        </span>
      </div>

      {/* Bottom Headline & Circular Arrow Button */}
      <div className="relative z-10 flex items-end justify-between gap-4 pt-12">
        <div className="space-y-2 max-w-md">
          <h3 className="text-2xl sm:text-3xl font-normal font-serif-ayur text-white leading-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed line-clamp-2">
            {content}
          </p>
        </div>

        <span className="w-11 h-11 rounded-full bg-[#fcfbf7] text-[#0d3b27] flex items-center justify-center flex-shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:bg-white">
          <ArrowUpRight className="w-5 h-5" />
        </span>
      </div>
    </Link>
  );
}
