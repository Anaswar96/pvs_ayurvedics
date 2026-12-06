import React from "react";
import HeroSection from "@/components/public/HeroSection";
import AboutSection from "@/components/public/AboutSection";
import ProductsSection from "@/components/public/ProductsSection";
import ServicesSection from "@/components/public/ServicesSection";
import KeralaHeritage from "@/components/public/KeralaHeritage";
import CtaBanner from "@/components/public/CtaBanner";
import EnquirySection from "@/components/public/EnquirySection";
import LocationSection from "@/components/public/LocationSection";
import { buildPageMetadata } from "@/lib/seo";
import {
  getSiteSettings,
  getWebsiteSections,
  getTrustPoints,
  getCategories,
  getProducts,
  getServices,
} from "@/lib/supabase/queries";

export const metadata = buildPageMetadata({
  title: "PVS Ayurvedics | Ayurvedic Clinic & Pilesaaram Care — Manjeri, Kerala",
  description:
    "Authentic Kerala Ayurvedic clinic and herbal formulations in Manjeri, Malappuram. Chat with our Ayurvedic doctor directly and explore Pilesaaram (പൈൽസ്സാരം) for Piles, Fistula & Fissure care.",
  path: "/",
  keywords: [
    "PVS Ayurvedics Manjeri",
    "Pilesaaram",
    "പൈൽസ്സാരം",
    "Piles Ayurvedic treatment Manjeri",
    "Fistula Fissure Ayurveda Kerala",
    "Ayurvedic clinic Malappuram",
  ],
});

export const revalidate = 60; // ISR revalidation every 60 seconds

export default async function HomePage() {
  const [
    settings,
    sections,
    trustPoints,
    categories,
    products,
    services,
  ] = await Promise.all([
    getSiteSettings(),
    getWebsiteSections(),
    getTrustPoints(),
    getCategories(),
    getProducts({ featuredOnly: false }),
    getServices(),
  ]);

  // Find individual section configurations by key
  const heroSection = sections.find((s) => s.section_key === "hero");
  const aboutSection = sections.find((s) => s.section_key === "our_story");
  const productsSection = sections.find((s) => s.section_key === "products");
  const servicesSection = sections.find((s) => s.section_key === "services");
  const keralaStorySection = sections.find((s) => s.section_key === "kerala_story");
  const ctaJourneySection = sections.find((s) => s.section_key === "cta_journey");
  const locationSection = sections.find((s) => s.section_key === "location");

  return (
    <div className="space-y-0">
      {/* 1. Editorial Hero Banner + Soft Architectural Trust Strip */}
      <HeroSection
        section={heroSection}
        trustPoints={trustPoints}
        settings={settings}
      />

      {/* 2. Services Section (Editorial Header + Offset-Frame Numbered Cards + Doctor Chat) */}
      <ServicesSection
        section={servicesSection}
        services={services}
        whatsappNumber={settings.whatsapp_number}
      />

      {/* 3. Kerala Heritage & Wellness Journey Visual Duo */}
      <section className="py-12 sm:py-16 bg-[#f4efe4] border-b border-[#0d3b27]/10 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-7 min-w-0">
              <KeralaHeritage section={keralaStorySection} />
            </div>
            <div className="lg:col-span-5 min-w-0">
              <CtaBanner section={ctaJourneySection} settings={settings} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Deep Forest-Emerald Brand & Approach Band with Angled Cutout */}
      <AboutSection section={aboutSection} />

      {/* 5. Products Showcase (Category Tabs + Auto-Scrolling Marquee) */}
      <ProductsSection
        section={productsSection}
        products={products}
        categories={categories}
        whatsappNumber={settings.whatsapp_number}
      />

      {/* 6. Dark Midnight-Emerald Pre-Footer: "Let's find the right care." + Embedded Enquiry & Map */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#092619] text-white overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#dfba73] uppercase block">
              We&apos;re Here To Guide Your Wellness
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal font-serif-ayur text-white leading-[1.1]">
              Let&apos;s find the right care.
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed max-w-xl font-light">
              Looking for authentic herbal remedies or physician guidance for yourself or your family? Start a conversation with our team in Manjeri.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
            {/* Left Col: Crisp White Conversation Enquiry Card */}
            <div className="lg:col-span-7 min-w-0">
              <EnquirySection products={products} services={services} />
            </div>

            {/* Right Col: Clinic Location & Map */}
            <div className="lg:col-span-5 min-w-0">
              <LocationSection settings={settings} section={locationSection} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
