import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WebsiteSection } from "@/lib/types";

interface AboutSectionProps {
  section?: WebsiteSection;
}

export default function AboutSection({ section }: AboutSectionProps) {
  if (section && !section.is_visible) return null;

  const subtitle = section?.subtitle || "OUR STORY & APPROACH";
  const title = section?.title || "Rooted in Tradition, Caring for Generations";
  const description =
    section?.content ||
    "At PVS Ayurvedics, we bring the wisdom of Ayurveda closer to your everyday life. Our focus is on natural care, thoughtful guidance, and wellness for the entire family.";
  const ctaText = section?.cta_text || "Learn more about us";
  const ctaUrl = section?.cta_url || "/about";
  const rawImage = section?.image_url;
  const imageSrc = rawImage && !rawImage.endsWith(".svg") ? rawImage : "/images/about-doctor.jpg";

  const pillars = [
    { num: "01", title: "Natural Ingredients", desc: "100% pure forest herbs & botanicals" },
    { num: "02", title: "Quality Focused", desc: "Classical Kerala decoction standards" },
    { num: "03", title: "People Centred", desc: "Tailored to your body constitution" },
    { num: "04", title: "Community Care", desc: "Accessible wellness in Manjeri" },
  ];

  return (
    <section id="story" className="py-12 sm:py-16 lg:py-24 bg-[#0d3b27] text-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left / Top Editorial Block (CareBridge deep brand section style) */}
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#dfba73] uppercase block">
              {subtitle}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal font-serif-ayur leading-[1.12] text-white">
              {title}
            </h2>

            {/* 2-Column Highlight Row with Crisp Top Hairlines */}
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="border-t border-white/25 pt-4 space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-serif-ayur font-normal text-white">
                  Pure
                </h3>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-emerald-200/80 leading-relaxed">
                  Ethically sourced Kerala botanicals
                </p>
              </div>
              <div className="border-t border-white/25 pt-4 space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-serif-ayur font-normal text-white">
                  Personal
                </h3>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-emerald-200/80 leading-relaxed">
                  Guidance tailored to your family
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed max-w-xl font-light">
              {description}
            </p>

            {/* Underlined Editorial Link */}
            <div>
              <Link
                href={ctaUrl}
                className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/60 hover:border-[#dfba73] hover:text-[#dfba73] pb-1 transition-colors group"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right / Bottom Editorial Clinic Portrait */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="relative w-full max-w-[440px] mx-auto aspect-[1024/935] rounded-2xl bg-[#072213] border border-white/15 overflow-hidden shadow-2xl group">
              <Image
                src={imageSrc}
                alt="PVS Ayurvedics Tradition & Care"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="text-center space-y-1 pt-1">
              <p className="text-[10px] tracking-[0.18em] uppercase text-emerald-200/80 font-semibold">
                Authentic Herbs. Honest Care.
              </p>
              <p className="text-xs text-emerald-100/60 italic font-serif-ayur">
                Rooted in Manjeri, Malappuram
              </p>
            </div>
          </div>

        </div>

        {/* 4 Numbered Approach Pillars Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item) => (
            <div key={item.num} className="space-y-1.5">
              <span className="text-[10px] font-mono text-[#dfba73] tracking-widest block">
                {item.num}
              </span>
              <h4 className="text-sm font-semibold text-white">{item.title}</h4>
              <p className="text-xs text-emerald-100/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
