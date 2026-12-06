import React from "react";
import Link from "next/link";
import Image from "next/image";
import PageHeroBand from "@/components/public/PageHeroBand";
import { getServices, getSiteSettings } from "@/lib/supabase/queries";
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/utils";
import {
  Stethoscope,
  Sparkles,
  Package,
  Users,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Leaf,
} from "lucide-react";

export const metadata = buildPageMetadata({
  title: "Holistic Ayurvedic Services & Doctor Chat | PVS Ayurvedics Manjeri",
  description:
    "Explore our Ayurvedic wellness services in Manjeri, Kerala. Chat directly with our Ayurvedic doctor on WhatsApp regarding consultation, Piles/Fistula/Fissure care, and therapies.",
  path: "/services",
  keywords: [
    "Ayurvedic services Manjeri",
    "Ayurvedic consultation Malappuram",
    "WhatsApp Ayurvedic doctor Kerala",
    "PVS Ayurvedics therapy",
  ],
});

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getServices(),
    getSiteSettings(),
  ]);

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "sparkles":
        return <Sparkles className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.6} />;
      case "package":
        return <Package className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.6} />;
      case "users":
        return <Users className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.6} />;
      case "stethoscope":
      default:
        return <Stethoscope className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.6} />;
    }
  };

  const heroChatUrl = getWhatsAppLink(
    settings.whatsapp_number,
    "Hello Doctor, I would like to consult regarding PVS Ayurvedics services."
  );
  const clinicPhone = settings.phone || "+91 9061-853-542";
  const clinicTelHref = `tel:${clinicPhone.replace(/[^\d+]/g, "")}`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <div className="bg-[#fcfbf7] min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      {/* Editorial Forest-Emerald Hero Band */}
      <PageHeroBand
        eyebrow="Clinical Care & Therapies · Manjeri"
        title="Holistic Care for Your Well-being"
        description="Rooted in authentic Kerala Ayurvedic tradition. Start with a direct WhatsApp conversation with our Ayurvedic physician for individualized guidance tailored to your health concerns."
        rightSlot={
          <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xs border border-[#dfba73]/25 p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#dfba73] uppercase">
                Service Directory
              </span>
              <span className="text-[11px] font-mono text-emerald-200/80">
                {services.length} Core Pillars
              </span>
            </div>

            <div className="space-y-2">
              {services.map((srv, idx) => (
                <a
                  key={srv.id}
                  href={`#${srv.slug}`}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-transparent hover:border-[#dfba73]/30 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[11px] text-[#dfba73] font-semibold flex-shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-[#fcfbf7] font-medium truncate">
                      {srv.title}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#dfba73]/75 flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#dfba73]" />
                </a>
              ))}
            </div>
          </div>
        }
      >
        <a
          href={heroChatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#dfba73] text-[#072213] text-xs font-bold tracking-wide hover:bg-[#ecd091] transition-all shadow-md"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat with Doctor</span>
        </a>

        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors group"
        >
          <span>Explore Formulations</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </PageHeroBand>

      {/* Main Architectural Services Grid (clean mobile & desktop cards, single consolidated physician card below) */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
          {services.map((srv, index) => {
            const isConsultation =
              srv.slug.toLowerCase().includes("consult") ||
              srv.title.toLowerCase().includes("consult");
            const isHerbalProducts =
              srv.slug.toLowerCase().includes("product") ||
              srv.title.toLowerCase().includes("product");

            const hasRealPhoto = Boolean(
              srv.image_url &&
                !srv.image_url.endsWith(".svg") &&
                !srv.image_url.endsWith("follow-up.png")
            );

            const doctorChatUrl = getWhatsAppLink(
              settings.whatsapp_number,
              `Hello Doctor, I would like to consult regarding ${srv.title}.`
            );

            return (
              <article
                key={srv.id}
                id={srv.slug}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#0d3b27]/12 shadow-[0_12px_34px_-18px_rgba(13,59,39,0.14)] p-5 sm:p-8 flex flex-col justify-between scroll-mt-24 transition-all duration-300 hover:border-[#0d3b27]/30"
              >
                <div className="space-y-4">
                  {hasRealPhoto && srv.image_url && (
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#edf3ee] border border-[#0d3b27]/10">
                      <Image
                        src={srv.image_url}
                        alt={srv.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  {/* Service Number Badge + Icon Medallion */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#edf3ee] border border-[#0d3b27]/12 flex items-center justify-center flex-shrink-0">
                        {getIcon(srv.icon_name)}
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#edf3ee] border border-[#0d3b27]/10 font-mono text-[10px] font-bold text-[#0d3b27] tracking-widest uppercase mb-1">
                          Service 0{index + 1}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-normal text-[#0d3b27] font-serif-ayur leading-snug">
                          {srv.title}
                        </h2>
                      </div>
                    </div>

                    {isConsultation && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-900">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Direct Guidance</span>
                      </span>
                    )}
                  </div>

                  {/* Brushed Gold Accent Line */}
                  <div className="w-10 h-[1.5px] bg-[#dfba73]" />

                  <p className="text-sm text-stone-600 leading-relaxed font-light">
                    {isConsultation
                      ? "Speak directly with our Ayurvedic doctor on WhatsApp first to discuss your health concerns and receive personalized guidance."
                      : srv.full_description || srv.short_description}
                  </p>

                  {/* Key Benefits (hidden for consultation to avoid listing consulting procedure) */}
                  {!isConsultation && srv.benefits && srv.benefits.length > 0 ? (
                    <div className="pt-1">
                      <h3 className="text-[10px] font-bold text-[#0d3b27] uppercase tracking-[0.16em] mb-2.5 font-sans">
                        What You Can Expect
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {srv.benefits.map((b, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 px-3 py-2 rounded-xl bg-[#fcfbf7] border border-[#0d3b27]/10 text-xs text-stone-700"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0 mt-0.5" />
                            <span className="leading-snug">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#fcfbf7] border border-[#0d3b27]/10 text-xs font-medium text-[#0d3b27]">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Direct WhatsApp Discussion</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#fcfbf7] border border-[#0d3b27]/10 text-xs font-medium text-[#0d3b27]">
                        <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Personalized Kerala Ayurveda</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Compact Service Action Footer */}
                <div className="pt-4 mt-6 border-t border-[#0d3b27]/10 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={doctorChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d3b27] hover:bg-[#165b33] text-white text-xs font-semibold transition-colors shadow-2xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#dfba73]" />
                    <span>Ask About {srv.title}</span>
                  </a>

                  {isHerbalProducts && (
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d3b27] hover:text-[#165b33] transition-colors group"
                    >
                      <span>Browse Formulations</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Single Consolidated Direct Physician Support Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10472f] via-[#0d3b27] to-[#072213] text-white border border-[#dfba73]/30 p-6 sm:p-10 shadow-[0_18px_42px_-18px_rgba(7,34,19,0.55)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-emerald-400/10 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#dfba73] uppercase block">
                Direct Physician Support
              </span>
              <h2 className="text-2xl sm:text-3xl font-normal font-serif-ayur text-[#fcfbf7] leading-snug">
                Chat with Doctor First
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed font-light">
                Start directly on WhatsApp with our Ayurvedic doctor for personal clarity regarding consultations, wellness programs, or herbal formulations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 w-full lg:w-auto flex-shrink-0">
              <a
                href={heroChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#dfba73] text-[#072213] text-xs font-bold tracking-wide hover:bg-[#ecd091] transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Doctor</span>
              </a>

              <a
                href={clinicTelHref}
                className="inline-flex items-center justify-center gap-1.5 py-1 text-xs text-emerald-200/85 hover:text-[#dfba73] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Clinic Reception: {clinicPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Warm Parchment Care Bridge */}
        <div className="rounded-3xl bg-[#f4efe4] border border-[#0d3b27]/12 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-emerald-800 uppercase block">
              Manjeri Clinic &amp; Dispensary
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal font-serif-ayur text-[#0d3b27] leading-snug">
              Looking for our flagship Pilesaaram formulation or clinic directions?
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
              Explore our classical herbal formulations including Pilesaaram for Piles, Fistula &amp; Fissure care, or visit our clinic on Court Road, Manjeri.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto flex-shrink-0">
            <Link
              href="/products/pilesaaram"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0d3b27] text-white text-xs font-bold tracking-wide hover:bg-[#165b33] transition-colors shadow-sm"
            >
              <span>Explore Pilesaaram</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#0d3b27]/25 bg-white text-[#0d3b27] text-xs font-bold hover:bg-[#edf3ee] transition-colors"
            >
              <span>Visit Clinic</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
