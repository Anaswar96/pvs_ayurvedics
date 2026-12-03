import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { WebsiteSection, SiteSettings } from "@/lib/types";
import { getWhatsAppLink } from "@/lib/utils";

interface CtaBannerProps {
  section?: WebsiteSection;
  settings: SiteSettings;
}

export default function CtaBanner({ section, settings }: CtaBannerProps) {
  if (section && !section.is_visible) return null;

  const title = section?.title || "Your Wellness Journey Starts Here.";
  const description =
    section?.content || "Have a question or need guidance? Our team is here to help.";
  const ctaText = section?.cta_text || "Book a Consultation";
  const ctaUrl = section?.cta_url || "/enquiry";
  const bgImage = section?.image_url;
  const whatsappUrl =
    section?.secondary_cta_url ||
    getWhatsAppLink(
      settings.whatsapp_number,
      "Hello PVS Ayurvedics, I would like to book an Ayurvedic consultation."
    );

  return (
    <div className="bg-[#0d3b27] text-white rounded-xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between h-full min-h-[320px] sm:min-h-[380px] shadow-md border border-[#0d3b27]">
      {/* Background Image if configured */}
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage}
            alt={title}
            fill
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#072213] via-[#072213]/80 to-transparent" />
        </div>
      )}

      {/* Botanical Background Accent */}
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

      <div className="space-y-3 relative z-10">
        <span className="text-[10px] font-bold tracking-[0.18em] text-[#dfba73] uppercase block">
          Begin Your Care
        </span>
        <h3 className="text-2xl sm:text-3xl font-normal font-serif-ayur text-white leading-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed max-w-sm">
          {description}
        </p>
      </div>

      {/* Buttons */}
      <div className="space-y-3 pt-6 relative z-10">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md bg-[#fcfbf7] text-[#0d3b27] text-xs font-bold tracking-[0.12em] uppercase hover:bg-white transition-all duration-200 shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-emerald-700" />
          <span>Chat with Doctor</span>
        </a>

        <Link
          href={ctaUrl}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md border border-white/25 text-white hover:bg-white/10 text-xs font-semibold transition-all duration-200 group"
        >
          <span>{ctaText}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
