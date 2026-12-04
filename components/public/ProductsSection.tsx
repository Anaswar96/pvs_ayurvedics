"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, MessageCircle, Pause, Play } from "lucide-react";
import ProductCard from "./ProductCard";
import { Product, Category, WebsiteSection } from "@/lib/types";
import { getWhatsAppLink } from "@/lib/utils";

interface ProductsSectionProps {
  section?: WebsiteSection;
  products: Product[];
  categories: Category[];
  whatsappNumber?: string;
}

export default function ProductsSection({
  section,
  products,
  categories,
  whatsappNumber,
}: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isPaused, setIsPaused] = useState(false);

  const title = section?.title || "Pure Ayurvedic Products for Everyday Wellness";
  const subtitle = section?.subtitle || "OUR PRODUCTS";

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(
          (p) =>
            p.category?.slug === activeCategory ||
            p.category_id === activeCategory ||
            categories.find((c) => c.slug === activeCategory)?.id === p.category_id
        );

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
  };

  if (section && !section.is_visible) return null;

  const repeatCount =
    filteredProducts.length > 1 ? Math.max(1, Math.ceil(6 / filteredProducts.length)) : 1;
  const halfTrack = Array.from({ length: repeatCount }, () => filteredProducts).flat();
  const fullTrack = [
    ...halfTrack.map((prod, idx) => ({ prod, isDuplicateHalf: false, trackKey: `pa-${idx}-${prod.id}` })),
    ...halfTrack.map((prod, idx) => ({ prod, isDuplicateHalf: true, trackKey: `pb-${idx}-${prod.id}` })),
  ];
  const durationSeconds = Math.max(28, Math.round(halfTrack.length * 4.5));

  const pilesaaramWhatsAppUrl = getWhatsAppLink(
    whatsappNumber || "+919496833542",
    "Hello Doctor, I would like to know more about Pilesaaram and consult regarding Piles / Fistula / Fissure care."
  );

  const pilesaaramPoints = [
    "ആയുർവേദ പരിചരണം",
    "Piles & Hemorrhoids Care",
    "Anal Fistula Care",
    "Anal Fissure Care",
  ];

  return (
    <section id="products" className="py-12 sm:py-16 lg:py-24 bg-[#fcfbf7] relative overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Section Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 lg:mb-10 gap-3 sm:gap-4">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-emerald-800 uppercase block">
              {subtitle}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#0d3b27] font-serif-ayur leading-[1.12]">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[#0d3b27] border-b border-[#0d3b27]/40 hover:border-[#0d3b27] pb-0.5 transition-colors group"
            >
              <span>View all formulations</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {filteredProducts.length > 1 && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
                title={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
                className="w-8 h-8 rounded-full border border-[#0d3b27]/20 text-[#0d3b27] hover:bg-[#edf3ee] flex items-center justify-center transition-colors"
              >
                {isPaused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* ── Flagship Product Spotlight: Pilesaaram ── */}
        <div className="bg-white rounded-3xl border border-[#0d3b27]/12 shadow-[0_14px_38px_-18px_rgba(13,59,39,0.16)] overflow-hidden mb-8 sm:mb-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Medicine Showcase Image */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#fcfbf7] via-[#f6f3ea] to-[#edf3ee] p-5 sm:p-8 flex flex-col justify-between items-center border-b lg:border-b-0 lg:border-r border-[#0d3b27]/10">
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0d3b27] text-[#dfba73] text-[10px] font-bold tracking-[0.16em] uppercase">
                Main Formulation
              </span>
              <span className="text-xs font-bold text-[#0d3b27] malayalam-text">
                പൈൽസ്സാരം • Pilesaaram
              </span>
            </div>

            <Link
              href="/products/pilesaaram"
              className="relative w-full max-w-[300px] sm:max-w-[330px] aspect-[1024/935] rounded-2xl bg-white border border-[#0d3b27]/10 shadow-sm overflow-hidden p-3 group"
            >
              <Image
                src="/images/products/pilesaaram.jpg"
                alt="Pilesaaram (പൈൽസ്സാരം) - Ayurvedic Care for Piles, Fistula & Fissure"
                fill
                sizes="(max-width: 1024px) 300px, 330px"
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="w-full pt-4 mt-4 border-t border-[#0d3b27]/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-stone-600">
              <span className="font-semibold text-[#0d3b27]">Pilesaaram (പൈൽസ്സാരം)</span>
              <span>Piles · Fistula · Fissure Care</span>
            </div>
          </div>

          {/* Right: Bilingual Ayurvedic Guidance & Actions */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5 sm:space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-emerald-800">
                <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                <span>Piles | Fistula | Fissure – Ayurvedic Care</span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#0d3b27] leading-snug malayalam-text">
                പൈൽസ് (Piles), ഫിസ്റ്റുല (Fistula), ഫിഷർ (Fissure) തുടങ്ങിയ പ്രശ്നങ്ങൾക്ക് ആയുർവേദ പരിചരണം തേടുന്നുണ്ടോ? 🌿
              </h3>

              <div className="space-y-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed malayalam-text">
                <p>
                  ഈ ആരോഗ്യപ്രശ്നങ്ങളെക്കുറിച്ച് ശരിയായ അറിവും അനുയോജ്യമായ ചികിത്സാ നിർദേശങ്ങളും തേടുന്നവർക്ക്{" "}
                  <strong className="text-[#0d3b27] font-semibold">PVS AYURVEDICS</strong>-ലേക്ക് സ്വാഗതം.
                </p>
                <p>
                  പൈൽസ്, ഫിസ്റ്റുല, ഫിഷർ തുടങ്ങിയ പ്രശ്നങ്ങളുമായി ബന്ധപ്പെട്ട ബുദ്ധിമുട്ടുകൾ അവഗണിക്കാതെ കൃത്യമായ വൈദ്യപരിശോധനയും വിദഗ്ധ നിർദേശവും തേടുക.
                </p>
              </div>

              {/* 4 Focused Care Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {pilesaaramPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#fcfbf7] border border-[#0d3b27]/10 text-xs font-medium text-[#0d3b27]"
                  >
                    <Leaf className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                    <span className="malayalam-text">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 border-t border-[#0d3b27]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={pilesaaramWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0d3b27] text-white text-xs font-bold tracking-wide hover:bg-[#165b33] transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#dfba73]" />
                <span>Chat with Doctor</span>
              </a>

              <Link
                href="/products/pilesaaram"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#0d3b27]/25 text-[#0d3b27] text-xs font-bold hover:bg-[#edf3ee] transition-colors group"
              >
                <span>Explore Pilesaaram Details</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Category Tabs ── */}
        {categories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain max-w-full pb-2.5 mb-6 sm:mb-8 scrollbar-none">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                activeCategory === "all"
                  ? "bg-[#0d3b27] text-white shadow-xs"
                  : "bg-white text-stone-600 hover:bg-emerald-50 border border-[#0d3b27]/12"
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  activeCategory === cat.slug
                    ? "bg-[#0d3b27] text-white shadow-xs"
                    : "bg-white text-stone-600 hover:bg-emerald-50 border border-[#0d3b27]/12"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* ── Auto-Scrolling Products Marquee (outside max-w container for full-bleed glide) ── */}
      {filteredProducts.length === 0 ? (
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-[#0d3b27]/20">
            <p className="text-stone-500 text-sm">No products in this category yet.</p>
          </div>
        </div>
      ) : filteredProducts.length === 1 ? (
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[295px]">
            <ProductCard product={filteredProducts[0]} whatsappNumber={whatsappNumber} />
          </div>
        </div>
      ) : (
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
            key={activeCategory}
            className="pvs-marquee-track items-stretch"
            data-paused={isPaused ? "true" : "false"}
            style={{ animationDuration: `${durationSeconds}s` }}
          >
            {fullTrack.map(({ prod, isDuplicateHalf, trackKey }) => (
              <div
                key={trackKey}
                aria-hidden={isDuplicateHalf ? true : undefined}
                className="w-[225px] sm:w-[270px] lg:w-[295px] flex-shrink-0 mx-2 sm:mx-3.5"
              >
                <ProductCard product={prod} whatsappNumber={whatsappNumber} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Mobile: View All button ── */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            href="/products"
            className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0d3b27] text-white text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#165b33] transition-all duration-200 shadow-sm group"
          >
            <span>View All Formulations</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
