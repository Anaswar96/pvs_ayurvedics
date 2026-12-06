import React from "react";
import { getSiteSettings, getProducts, getServices } from "@/lib/supabase/queries";
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/utils";
import PageHeroBand from "@/components/public/PageHeroBand";
import EnquirySection from "@/components/public/EnquirySection";
import LocationSection from "@/components/public/LocationSection";
import { Phone, Mail, Clock, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";

export const metadata = buildPageMetadata({
  title: "Contact Us & Clinic Location | PVS Ayurvedics Manjeri",
  description:
    "Visit PVS Ayurvedics at Court Road, Manjeri, Malappuram, Kerala. Phone: +91 9061-853-542. Schedule your Ayurvedic consultation or connect via WhatsApp.",
  path: "/contact",
  keywords: [
    "PVS Ayurvedics Court Road Manjeri",
    "Ayurvedic clinic Manjeri phone",
    "PVS Ayurvedics location Malappuram",
  ],
});

export default async function ContactPage() {
  const [settings, products, services] = await Promise.all([
    getSiteSettings(),
    getProducts(),
    getServices(),
  ]);

  const whatsappUrl = getWhatsAppLink(
    settings.whatsapp_number,
    "Hello PVS Ayurvedics, I would like to visit your clinic in Manjeri. Could you share consultation timings?"
  );
  const clinicPhone = settings.phone || "+91 9061-853-542";
  const clinicTelHref = `tel:${clinicPhone.replace(/[^\d+]/g, "")}`;
  const clinicAddress = settings.address || "Court Road, Manjeri, Malappuram District, Kerala 676121";
  const workingHours = settings.working_hours || "Mon - Sat: 9:00 AM - 7:00 PM";

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <div className="bg-[#fcfbf7] min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <PageHeroBand
        eyebrow="Manjeri Clinic & Dispensary · Kerala"
        title="We're Here to Guide Your Health"
        description="Visit our clinic on Court Road, Manjeri, Malappuram or connect directly via WhatsApp and phone for personalized Ayurvedic care."
        rightSlot={
          <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xs border border-[#dfba73]/25 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#dfba73] uppercase">
                Clinic Quick Info
              </span>
              <span className="text-[11px] font-mono text-emerald-200/80">
                Manjeri, Kerala
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#dfba73] flex-shrink-0 mt-0.5" />
                <span className="text-emerald-50/90 leading-relaxed">{clinicAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#dfba73] flex-shrink-0" />
                <a href={clinicTelHref} className="text-[#fcfbf7] font-semibold hover:text-[#dfba73] transition-colors">
                  {clinicPhone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#dfba73] flex-shrink-0" />
                <span className="text-emerald-100/85">{workingHours}</span>
              </div>
            </div>
          </div>
        }
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#dfba73] text-[#072213] text-xs font-bold tracking-wide hover:bg-[#ecd091] transition-all shadow-md"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>

        <a
          href={clinicTelHref}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#dfba73]" />
          <span>Call Clinic Reception</span>
        </a>
      </PageHeroBand>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-10 sm:space-y-12">
        {/* 4 Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="rounded-2xl border border-[#0d3b27]/12 bg-white p-6 shadow-[0_10px_28px_-16px_rgba(13,59,39,0.14)] hover:border-[#0d3b27]/30 transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#edf3ee] border border-[#0d3b27]/10 text-[#0d3b27] flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </div>
            <div className="w-7 h-[1.5px] bg-[#dfba73]" />
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-sans">Phone Support</h2>
            <a href={clinicTelHref} className="text-sm font-bold text-[#0d3b27] hover:underline block">
              {clinicPhone}
            </a>
            <p className="text-[11px] text-stone-500">Direct clinic reception line</p>
          </div>

          <div className="rounded-2xl border border-[#0d3b27]/12 bg-white p-6 shadow-[0_10px_28px_-16px_rgba(13,59,39,0.14)] hover:border-[#0d3b27]/30 transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#edf3ee] border border-[#0d3b27]/10 text-[#0d3b27] flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="w-7 h-[1.5px] bg-[#dfba73]" />
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-sans">WhatsApp Chat</h2>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-emerald-800 hover:underline inline-flex items-center gap-1"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <p className="text-[11px] text-stone-500">Instant physician &amp; order chat</p>
          </div>

          <div className="rounded-2xl border border-[#0d3b27]/12 bg-white p-6 shadow-[0_10px_28px_-16px_rgba(13,59,39,0.14)] hover:border-[#0d3b27]/30 transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#edf3ee] border border-[#0d3b27]/10 text-[#0d3b27] flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
            <div className="w-7 h-[1.5px] bg-[#dfba73]" />
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-sans">Email Inquiries</h2>
            <a href={`mailto:${settings.email}`} className="text-sm font-bold text-[#0d3b27] hover:underline block truncate">
              {settings.email || "info@pvsayurvedics.com"}
            </a>
            <p className="text-[11px] text-stone-500">Response within 24 business hours</p>
          </div>

          <div className="rounded-2xl border border-[#0d3b27]/12 bg-white p-6 shadow-[0_10px_28px_-16px_rgba(13,59,39,0.14)] hover:border-[#0d3b27]/30 transition-all space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#edf3ee] border border-[#0d3b27]/10 text-[#0d3b27] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div className="w-7 h-[1.5px] bg-[#dfba73]" />
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-sans">Working Hours</h2>
            <p className="text-xs font-bold text-[#0d3b27]">
              {workingHours}
            </p>
            <p className="text-[11px] text-stone-500">Sunday morning appointments</p>
          </div>
        </div>

        {/* 2-Column: Form + Location & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 min-w-0">
            <EnquirySection products={products} services={services} />
          </div>

          <div className="lg:col-span-5 min-w-0">
            <LocationSection settings={settings} />
          </div>
        </div>
      </div>
    </div>
  );
}
