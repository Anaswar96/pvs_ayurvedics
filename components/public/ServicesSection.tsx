import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Stethoscope, Sparkles, Package, Users, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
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
  if (section && !section.is_visible) return null;

  const title = section?.title || "Holistic Care for Your Well-being";
  const subtitle = section?.subtitle || "OUR SERVICES";

  const getServiceIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "sparkles":
        return <Sparkles className="w-6 h-6 text-[#0d3b27]" strokeWidth={1.5} />;
      case "package":
        return <Package className="w-6 h-6 text-[#0d3b27]" strokeWidth={1.5} />;
      case "users":
        return <Users className="w-6 h-6 text-[#0d3b27]" strokeWidth={1.5} />;
      case "stethoscope":
      default:
        return <Stethoscope className="w-6 h-6 text-[#0d3b27]" strokeWidth={1.5} />;
    }
  };

  const doctorChatUrl = getWhatsAppLink(
    whatsappNumber,
    "Hello Doctor, I would like to consult with you regarding my health concern."
  );

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-24 bg-[#fcfbf7] border-b border-emerald-950/10 relative overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Editorial Left-Aligned Header (CareBridge rhythm) */}
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-emerald-800 uppercase block">
            {subtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#0d3b27] font-serif-ayur leading-[1.12]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
            Whether it&apos;s everyday herbal wellness or specialist physician guidance, we start with you—your constitution, your routines, and natural balance.
          </p>
          <div className="pt-1">
            <a
              href={doctorChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0d3b27] border-b border-[#0d3b27]/40 hover:border-[#0d3b27] pb-0.5 transition-colors group"
            >
              <span>Chat with our doctor</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Architectural Numbered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7">
          {services.map((srv, idx) => {
            const isConsultation =
              srv.slug.toLowerCase().includes("consult") ||
              srv.title.toLowerCase().includes("consult");
            const stepNum = `0${idx + 1}`;
            const cardContent = (
              <div className="group flex flex-col justify-between h-full">
                <div>
                  {/* Image with Signature Architectural Offset Emerald Frame */}
                  {srv.image_url ? (
                    <div className="relative w-full aspect-[16/10] bg-white border border-[#0d3b27]/15 ayur-offset-frame overflow-hidden mb-6 transition-transform duration-300 group-hover:-translate-y-1">
                      <Image
                        src={srv.image_url}
                        alt={srv.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 bg-white border border-[#0d3b27]/20 ayur-offset-frame-soft flex items-center justify-center mb-6">
                      {getServiceIcon(srv.icon_name)}
                    </div>
                  )}

                  {/* Title + Diagonal Arrow */}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-xl font-normal text-[#0d3b27] font-serif-ayur group-hover:text-[#165b33] transition-colors">
                      {srv.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#0d3b27] flex-shrink-0 mt-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-5">
                    {isConsultation
                      ? "Chat directly with our Ayurvedic doctor first for personalized guidance."
                      : srv.short_description}
                  </p>
                </div>

                {/* Bottom Divider + Step Number */}
                <div className="pt-3 border-t border-[#0d3b27]/15 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-stone-400 tracking-widest">{stepNum}</span>
                  <span className="font-semibold text-[#0d3b27] inline-flex items-center gap-1">
                    {isConsultation ? (
                      <>
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Chat with Doctor</span>
                      </>
                    ) : (
                      <span>Explore</span>
                    )}
                  </span>
                </div>
              </div>
            );

            return isConsultation ? (
              <a
                key={srv.id}
                href={doctorChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus:outline-none"
              >
                {cardContent}
              </a>
            ) : (
              <Link
                key={srv.id}
                href={`/services#${srv.slug}`}
                className="block focus:outline-none"
              >
                {cardContent}
              </Link>
            );
          })}
        </div>

        {/* Direct Doctor Chat Callout */}
        <div className="mt-12 rounded-lg bg-white border border-[#0d3b27]/15 ayur-offset-frame-soft p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-[0.18em] text-emerald-800 uppercase block">
              Direct Physician Guidance
            </span>
            <h3 className="text-lg sm:text-xl font-normal text-[#0d3b27] font-serif-ayur">
              Want to consult our Ayurvedic doctor?
            </h3>
            <p className="text-xs sm:text-sm text-stone-600">
              No lengthy booking procedure — chat directly with our doctor first on WhatsApp.
            </p>
          </div>
          <a
            href={doctorChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0d3b27] text-white text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#165b33] transition-colors shadow-sm flex-shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#dfba73]" />
            <span>Chat with Doctor</span>
          </a>
        </div>

      </div>
    </section>
  );
}
