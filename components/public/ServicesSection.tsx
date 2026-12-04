"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Stethoscope,
  Sparkles,
  Package,
  Users,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";
import { Service, WebsiteSection } from "@/lib/types";
import { getWhatsAppLink } from "@/lib/utils";

interface ServicesSectionProps {
  section?: WebsiteSection;
  services: Service[];
  whatsappNumber?: string;
}

export default function ServicesSection({
  section,
  services,
  whatsappNumber = "+919496833542",
}: ServicesSectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  if (section && !section.is_visible) return null;
  if (!services || services.length === 0) return null;

  const rawTitle = section?.title?.trim();
  const rawSubtitle = section?.subtitle?.trim();
  const title =
    !rawTitle || rawTitle === "Holistic Care for Your Well-being"
      ? "സമ്പൂർണ്ണ ആരോഗ്യത്തിനായി ആയുർവേദ പരിചരണം"
      : rawTitle;
  const subtitle =
    !rawSubtitle || rawSubtitle.toUpperCase() === "OUR SERVICES"
      ? "ഞങ്ങളുടെ സേവനങ്ങൾ"
      : rawSubtitle;

  const getServiceIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "sparkles":
        return <Sparkles className="w-5 h-5 text-[#dfba73]" strokeWidth={1.6} />;
      case "package":
        return <Package className="w-5 h-5 text-[#dfba73]" strokeWidth={1.6} />;
      case "users":
        return <Users className="w-5 h-5 text-[#dfba73]" strokeWidth={1.6} />;
      case "stethoscope":
      default:
        return <Stethoscope className="w-5 h-5 text-[#dfba73]" strokeWidth={1.6} />;
    }
  };

  const doctorChatUrl = getWhatsAppLink(
    whatsappNumber,
    "Hello Doctor, I would like to consult with you regarding my health concern."
  );

  // Build enough cards per half so -50% marquee reset is seamless across ultrawide screens
  const repeatCount = Math.max(2, Math.ceil(6 / services.length));
  const halfTrack = Array.from({ length: repeatCount }, (_, groupIdx) =>
    services.map((srv, srvIdx) => ({
      srv,
      indexNum: `0${srvIdx + 1}`,
      groupIdx,
    }))
  ).flat();

  const fullTrack = [
    ...halfTrack.map((item, i) => ({ ...item, isDuplicateHalf: false, trackKey: `a-${i}-${item.srv.id}` })),
    ...halfTrack.map((item, i) => ({ ...item, isDuplicateHalf: true, trackKey: `b-${i}-${item.srv.id}` })),
  ];

  return (
    <section
      id="services"
      className="py-14 sm:py-16 lg:py-20 bg-[#fcfbf7] border-b border-[#0d3b27]/10 relative overflow-x-clip"
    >
      {/* Editorial Header Row */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-8 sm:mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl space-y-2.5 malayalam-text">
            <span className="text-xs font-bold tracking-wide text-emerald-800 block">
              {subtitle}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#0d3b27] font-serif-ayur leading-snug">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl font-normal">
              നിങ്ങളുടെ ആരോഗ്യത്തിന് അനുയോജ്യമായ ആയുർവേദ ചികിത്സകളും, വിദഗ്ദ്ധ ഡോക്ടർമാരുടെ മാർഗ്ഗനിർദ്ദേശവും, ശുദ്ധമായ ഔഷധക്കൂട്ടുകളും.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={doctorChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d3b27] text-white text-xs font-semibold hover:bg-[#165b33] transition-colors shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#dfba73]" />
              <span>Chat with Doctor</span>
            </a>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0d3b27] border-b border-[#0d3b27]/35 hover:border-[#0d3b27] pb-0.5 transition-colors group"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
              title={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
              className="w-8 h-8 rounded-full border border-[#0d3b27]/20 text-[#0d3b27] hover:bg-[#edf3ee] flex items-center justify-center transition-colors"
            >
              {isPaused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Auto-Scrolling Horizontal Marquee Strip */}
      <div className="relative w-full overflow-hidden pvs-marquee-wrapper py-4 touch-pan-y">
        {/* Soft Architectural Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 lg:w-28 z-10 bg-gradient-to-r from-[#fcfbf7] via-[#fcfbf7]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 lg:w-28 z-10 bg-gradient-to-l from-[#fcfbf7] via-[#fcfbf7]/85 to-transparent"
        />

        <div
          className="pvs-marquee-track items-stretch"
          data-paused={isPaused ? "true" : "false"}
        >
          {fullTrack.map(({ srv, indexNum, isDuplicateHalf, trackKey }) => {
            const isConsultation =
              srv.slug.toLowerCase().includes("consult") ||
              srv.title.toLowerCase().includes("consult");

            const cardClassName =
              "group/card relative overflow-hidden w-[260px] sm:w-[320px] lg:w-[345px] flex-shrink-0 mx-2 sm:mx-3.5 rounded-2xl bg-gradient-to-br from-[#10472f] via-[#0d3b27] to-[#072213] text-white border border-[#dfba73]/25 p-5 sm:p-7 shadow-[0_14px_34px_-16px_rgba(7,34,19,0.45)] hover:shadow-[0_22px_44px_-14px_rgba(7,34,19,0.65)] hover:border-[#dfba73]/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between min-h-[240px] sm:min-h-[265px] focus:outline-none";

            const cardInner = (
              <>
                {/* Top Metallic Gold Hairline + Ambient Botanical Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#dfba73]/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-emerald-400/10 blur-2xl"
                />

                <div className="relative z-10">
                  {/* Icon Medallion + Brass Step Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#dfba73]/30 flex items-center justify-center shadow-inner transition-colors group-hover/card:bg-white/15 group-hover/card:border-[#dfba73]/60">
                      {getServiceIcon(srv.icon_name)}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-[#dfba73]/25 font-mono text-[11px] font-semibold tracking-widest text-[#dfba73]">
                      {indexNum}
                    </span>
                  </div>

                  {/* Subtle Editorial Gold Divider */}
                  <div className="w-8 h-[1.5px] bg-[#dfba73]/80 mb-3.5 transition-all duration-300 group-hover/card:w-14" />

                  {/* Title + Arrow */}
                  <div className="flex items-start justify-between gap-2.5 mb-2">
                    <h3 className="text-xl font-normal text-[#fcfbf7] font-serif-ayur leading-snug group-hover/card:text-[#dfba73] transition-colors">
                      {srv.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#dfba73]/75 flex-shrink-0 mt-1 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-[#dfba73]" />
                  </div>

                  <p className="text-xs sm:text-[13px] text-emerald-100/80 leading-relaxed line-clamp-2 font-light">
                    {isConsultation
                      ? "Speak directly with our Ayurvedic physician first for personalized guidance."
                      : srv.short_description}
                  </p>
                </div>

                {/* Hairline Action Footer */}
                <div className="relative z-10 pt-4 mt-5 border-t border-white/15 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#dfba73] inline-flex items-center gap-1.5">
                    {isConsultation ? (
                      <>
                        <MessageCircle className="w-3.5 h-3.5 text-[#dfba73]" />
                        <span>Chat with Doctor</span>
                      </>
                    ) : (
                      <span>Explore Service</span>
                    )}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#fcfbf7] group-hover/card:bg-[#dfba73] group-hover/card:text-[#0d3b27] group-hover/card:border-[#dfba73] transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </>
            );

            return isConsultation ? (
              <a
                key={trackKey}
                href={doctorChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={isDuplicateHalf ? true : undefined}
                tabIndex={isDuplicateHalf ? -1 : undefined}
                className={cardClassName}
              >
                {cardInner}
              </a>
            ) : (
              <Link
                key={trackKey}
                href={`/services#${srv.slug}`}
                aria-hidden={isDuplicateHalf ? true : undefined}
                tabIndex={isDuplicateHalf ? -1 : undefined}
                className={cardClassName}
              >
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
