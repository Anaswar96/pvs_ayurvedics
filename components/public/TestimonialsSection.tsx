"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Testimonial } from "@/lib/types";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  if (!testimonials || testimonials.length === 0) return null;

  const current = testimonials[currentIndex] || testimonials[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const diffX = touchStart.current.x - e.changedTouches[0].clientX;
    const diffY = touchStart.current.y - e.changedTouches[0].clientY;
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.25) {
      if (diffX > 0) handleNext();
      else handlePrev();
    }
    touchStart.current = null;
  };

  return (
    <div
      className="max-w-4xl mx-auto py-4 sm:py-6 select-none touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-emerald-800 uppercase block mb-4">
        Patient Stories
      </span>

      {/* Oversized Editorial Serif Quotation Mark */}
      <div
        aria-hidden="true"
        className="font-serif-ayur text-6xl sm:text-7xl leading-none text-[#b38f4d]/60 mb-3"
      >
        &rdquo;
      </div>

      {/* Editorial Quote */}
      <blockquote className="text-xl sm:text-2xl lg:text-[28px] font-serif-ayur font-normal text-[#0d3b27] leading-[1.35] mb-8">
        &ldquo;{current.quote}&rdquo;
      </blockquote>

      {/* Author Identity & Circular Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#0d3b27]/15">
        <div className="flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-full overflow-hidden bg-[#dfba73]/25 border border-[#0d3b27]/15 flex items-center justify-center flex-shrink-0">
            {current.author_image ? (
              <Image
                src={current.author_image}
                alt={current.author_name}
                fill
                className="object-cover"
              />
            ) : (
              <span className="font-serif-ayur text-sm font-bold text-[#0d3b27]">
                {current.author_name.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0d3b27] leading-tight">
              {current.author_name}
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">{current.location}</p>
          </div>
        </div>

        {/* Dots Left + Outlined Circle Arrow Controls Right */}
        {testimonials.length > 1 && (
          <div className="flex items-center justify-between sm:justify-end gap-6">
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    currentIndex === idx ? "w-5 bg-[#0d3b27]" : "w-1.5 bg-[#0d3b27]/25"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                className="w-11 h-11 rounded-full border border-[#0d3b27]/25 hover:border-[#0d3b27] hover:bg-[#0d3b27] text-[#0d3b27] hover:text-white flex items-center justify-center transition-all active:scale-95"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-11 h-11 rounded-full border border-[#0d3b27]/25 hover:border-[#0d3b27] hover:bg-[#0d3b27] text-[#0d3b27] hover:text-white flex items-center justify-center transition-all active:scale-95"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
