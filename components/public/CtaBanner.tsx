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

  const rawTitle = section?.title?.trim();
  const rawDescription = section?.content?.trim();
  const title =
    !rawTitle || rawTitle === "Your Wellness Journey Starts Here."
      ? "നിങ്ങളുടെ ആരോഗ്യയാത്ര ഇവിടെ ആരംഭിക്കുന്നു"
      : rawTitle;
  const description =
    !rawDescription ||
    rawDescription === "Have a question or need guidance? Our team is here to help."
      ? "സംശയങ്ങളോ മാർഗ്ഗനിർദ്ദേശമോ ആവശ്യമുണ്ടോ? സഹായിക്കാൻ ഞങ്ങളുടെ ടീം ഒപ്പമുണ്ട്."
      : rawDescription;
  const ctaText = section?.cta_text || "Book a Consultation";
  const ctaUrl = section?.cta_url || "/enquiry";
  const bgImage = section?.image_url && !section.image_url.endsWith(".svg") ? section.image_url : null;
  const whatsappUrl =
    section?.secondary_cta_url ||
    getWhatsAppLink(
      settings.whatsapp_number,
      "Hello PVS Ayurvedics, I would like to book an Ayurvedic consultation."
    );

  return (
    <div className="bg-[#0d3b27] text-white rounded-2xl p-7 sm:p-10 relative overflow-hidden flex flex-col justify-between h-full min-h-[320px] sm:min-h-[360px] shadow-[0_14px_34px_-16px_rgba(7,34,19,0.45)] border border-[#0d3b27]">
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
        <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold font-serif-ayur text-white leading-snug malayalam-text">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed max-w-sm malayalam-text">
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
