"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Leaf,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { WebsiteSection, TrustPoint, SiteSettings } from "@/lib/types";
import { getWhatsAppLink } from "@/lib/utils";

interface HeroSectionProps {
  section?: WebsiteSection;
  trustPoints: TrustPoint[];
  settings?: SiteSettings;
}

interface BannerSlide {
  id: string;
  image_url: string;
  link?: string;
}

const PREMIUM_HERO_BANNER = "/images/hero-banner-premium.jpg";

function resolveHeroImageUrl(url?: string | null): string {
  if (
    !url ||
    url.trim() === "" ||
    url.includes("if4tk6fzoyyybuzccooh.webp") ||
    url.includes("hero-ayurvedic.svg") ||
    url.includes("hero-ayurvedic.png")
  ) {
    return PREMIUM_HERO_BANNER;
  }
  return url;
}

export default function HeroSection({ section, trustPoints, settings }: HeroSectionProps) {
  // Extract up to 3 hero banner slides from section meta_data or fallback image_url
  const rawBanners = section?.meta_data?.hero_banners as BannerSlide[] | undefined;

  let banners: BannerSlide[] = [];
  if (Array.isArray(rawBanners) && rawBanners.length > 0) {
    banners = rawBanners
      .filter((b) => b && b.image_url && b.image_url.trim() !== "")
      .map((b) => ({ ...b, image_url: resolveHeroImageUrl(b.image_url) }));
  }

  // Fallback to section.image_url or default premium banner
  if (banners.length === 0) {
    banners = [
      {
        id: "banner-1",
        image_url: resolveHeroImageUrl(section?.image_url),
        link: "/products",
      },
    ];
  }

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);

  // Auto-slide transition every 6 seconds
  useEffect(() => {
    if (banners.length <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [banners.length, isHovered]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  if (section && !section.is_visible) return null;

  // Touch Swipe for Mobile (ignore vertical scroll gestures)
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({ x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diffX = touchStart.x - e.changedTouches[0].clientX;
    const diffY = touchStart.y - e.changedTouches[0].clientY;
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.25) {
      if (diffX > 0) handleNext();
      else handlePrev();
    }
    setTouchStart(null);
  };

  // Icon mapping for soft editorial trust strip
  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case "shieldcheck":
      case "shield":
        return <ShieldCheck className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.5} />;
      case "hearthandshake":
      case "heart":
        return <HeartHandshake className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.5} />;
      case "mappin":
      case "map":
        return <MapPin className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.5} />;
      case "leaf":
      default:
        return <Leaf className="w-5 h-5 text-[#0d3b27]" strokeWidth={1.5} />;
    }
  };

  const topTrustPoints = trustPoints.slice(0, 4);
  const doctorChatUrl = getWhatsAppLink(
    settings?.whatsapp_number || "+919496833542",
    "Hello Doctor, I would like to consult regarding my health concern."
  );

  return (
    <section className="relative w-full overflow-hidden bg-[#072213] flex flex-col">
      {/* 1. Editorial Hero Banner + Atmospheric Copy */}
      <div
        className="relative w-full overflow-hidden select-none touch-pan-y"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Background / Mobile Uncropped Image Frame */}
        <div className="relative w-full sm:h-[560px] lg:h-[640px] xl:h-[680px] bg-[#072213]">
          {banners.map((banner, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={banner.id || index}
                className={`w-full transition-opacity duration-700 ease-in-out ${
                  isActive
                    ? "relative sm:absolute sm:inset-0 sm:h-full opacity-100 z-10"
                    : "absolute inset-0 h-full opacity-0 z-0 pointer-events-none"
                }`}
              >
                {/* Mobile: full-width framing below fixed transparent header; Desktop: full-bleed cover */}
                <div className="sm:hidden relative w-full h-[250px] overflow-hidden">
                  <Image
                    src={banner.image_url}
                    alt={`PVS Ayurvedics Hero Banner ${index + 1}`}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#072213] to-transparent pointer-events-none" />
                </div>

                <div className="hidden sm:block relative w-full h-full">
                  <Image
                    src={banner.image_url}
                    alt={`PVS Ayurvedics Hero Banner ${index + 1}`}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                  {/* Rich directional gradient scrim for crisp editorial contrast on desktop */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#072213]/92 via-[#072213]/65 to-[#072213]/15" />
                </div>
              </div>
            );
          })}

          {/* Editorial Hero Typography & CTAs */}
          <div className="relative sm:absolute sm:inset-0 z-20 flex items-center bg-[#072213] sm:bg-transparent">
            <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-3 pb-8 sm:pt-16 sm:pb-0">
              <div className="max-w-xl space-y-4 sm:space-y-5 text-white">
                {/* Eyebrow with horizontal hairline */}
                <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#dfba73] uppercase">
                  <span className="w-6 h-[1px] bg-[#dfba73]" />
                  <span>Authentic Kerala Ayurveda • Manjeri</span>
                </div>

                {/* Editorial Headline */}
                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-normal font-serif-ayur leading-[1.08] tracking-tight text-[#fcfbf7]">
                  Pure care.
                  <br />
                  Rooted in nature.
                </h1>

                {/* Subcopy */}
                <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed max-w-md font-light">
                  Authentic Kerala herbal formulations and thoughtful guidance—crafted for everyday family wellness.
                </p>

                {/* Primary Architectural CTA + Secondary Doctor Chat Link */}
                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-between sm:justify-center gap-4 px-6 py-3.5 rounded-md bg-[#fcfbf7] text-[#0d3b27] text-xs font-bold tracking-[0.12em] uppercase hover:bg-white transition-all shadow-lg active:scale-[0.99] group w-full sm:w-auto"
                  >
                    <span>Explore Formulations</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={doctorChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white/95 hover:text-[#dfba73] border-b border-white/40 hover:border-[#dfba73] pb-1 w-fit transition-colors"
                  >
                    <span>Chat with our doctor</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Subtle Location Tag on Mobile Bottom-Right */}
                <div className="pt-2 flex items-center justify-end sm:hidden text-[10px] tracking-[0.16em] uppercase text-emerald-200/75 gap-1.5">
                  <MapPin className="w-3 h-3 text-[#dfba73]" />
                  <span>Manjeri, Malappuram</span>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Navigation Arrows (only when multiple slides) */}
          {banners.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Slide"
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-sm transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Slide"
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-sm transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute top-3 right-3 sm:bottom-5 sm:top-auto sm:right-8 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-xs">
                {banners.map((_, dotIndex) => (
                  <button
                    key={dotIndex}
                    type="button"
                    onClick={() => setCurrentSlide(dotIndex)}
                    aria-label={`Go to slide ${dotIndex + 1}`}
                    className={`rounded-full transition-all ${
                      dotIndex === currentSlide ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. Soft Tinted Architectural Trust Strip */}
      {topTrustPoints.length > 0 && (
        <div className="w-full bg-[#edf3ee] border-b border-[#0d3b27]/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
              {topTrustPoints.map((tp) => (
                <div
                  key={tp.id}
                  className="flex flex-col items-center text-center gap-2 px-1"
                >
                  <div className="w-9 h-9 rounded-full border border-[#0d3b27]/15 bg-white/70 flex items-center justify-center">
                    {getIcon(tp.icon_name)}
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-[13px] font-semibold text-[#0d3b27] leading-snug">
                      {tp.title}
                    </h4>
                    {tp.subtitle && (
                      <p className="text-[11px] text-stone-600 line-clamp-1 hidden sm:block">
                        {tp.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
