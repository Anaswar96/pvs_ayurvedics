"use client";

import React from "react";
import { getWhatsAppLink } from "@/lib/utils";

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  message?: string;
  buttonLabel?: string;
  enabled?: boolean;
}

export default function FloatingWhatsApp({
  phoneNumber = "+919496833542",
  message = "Hello PVS Ayurvedics, I would like to inquire about your Ayurvedic treatments and products.",
  buttonLabel = "Chat with Us",
  enabled = true,
}: FloatingWhatsAppProps) {
  // If explicitly disabled in admin settings, do not render
  if (enabled === false) {
    return null;
  }

  const whatsappUrl = getWhatsAppLink(phoneNumber, message);

  return (
    <aside aria-label="WhatsApp Quick Contact" className="select-none">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="whatsapp-sticky-button"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 overflow-hidden flex items-center gap-2 sm:gap-2.5 bg-gradient-to-br from-[#10472f] via-[#0d3b27] to-[#072213] text-[#fcfbf7] pl-2.5 pr-3.5 py-2 sm:pl-3 sm:pr-4 sm:py-2.5 rounded-full border border-[#dfba73]/50 hover:border-[#dfba73]/90 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 group backdrop-blur-xs animate-pulse-subtle"
        aria-label={buttonLabel || "Chat on WhatsApp with PVS Ayurvedics"}
      >
        {/* Soft Diagonal Brushed-Gold Light Glint */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-[#dfba73]/25 to-transparent animate-wa-shimmer"
        />

        {/* Subtle Green WhatsApp Emblem inside Frosted Gold Ring */}
        <span className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 border border-[#dfba73]/30 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          <svg
            className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-[#25D366]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.201.3-.778.98-.954 1.18-.176.2-.352.226-.653.076-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.377-.025-.527-.075-.15-.678-1.633-.929-2.237-.245-.588-.493-.508-.678-.518-.176-.009-.377-.009-.578-.009s-.527.075-.803.376c-.276.3-1.054 1.03-1.054 2.511 0 1.481 1.08 2.912 1.231 3.113.15.201 2.124 3.243 5.145 4.549.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.58-.087 1.78-.728 2.03-1.431.25-.703.25-1.305.176-1.431-.075-.126-.276-.201-.577-.351z" />
            <path d="M12.004 0C5.373 0 0 5.373 0 12c0 2.112.551 4.167 1.597 5.98L.066 23.934l6.108-1.503A11.968 11.968 0 0012.004 24C18.63 24 24 18.627 24 12c0-6.627-5.37-12-11.996-12zm0 21.956c-1.802 0-3.568-.485-5.111-1.402l-.366-.217-3.799.934.953-3.702-.238-.378a9.92 9.92 0 01-1.523-5.191c0-5.495 4.475-9.97 9.974-9.97 5.498 0 9.974 4.475 9.974 9.97 0 5.496-4.476 9.97-10.074 9.97z" />
          </svg>
        </span>

        {/* Text Label */}
        <span className="relative z-10 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap text-[#fcfbf7]">
          {buttonLabel}
        </span>

        {/* Soft Pulsing Brushed-Gold Availability Dot */}
        <span className="relative z-10 flex h-2 w-2 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#dfba73] opacity-70" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#dfba73]" />
        </span>
      </a>
    </aside>
  );
}
