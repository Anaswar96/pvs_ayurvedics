"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Clock, ArrowRight, ExternalLink, Map, Compass } from "lucide-react";
import { SiteSettings, WebsiteSection } from "@/lib/types";

interface LocationSectionProps {
  settings: SiteSettings;
  section?: WebsiteSection;
}

const DEFAULT_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.758416801905!2d76.11586527583685!3d11.119760752150117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a938b8160ef%3A0x2db42831f457ff0e!2sManjeri%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

function sanitizeGoogleMapEmbedUrl(rawUrl?: string | null): string | null {
  const candidate = (rawUrl || DEFAULT_EMBED_URL).trim();
  if (!candidate) return null;
  try {
    const parsed = new URL(candidate);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "www.google.com" ||
        parsed.hostname === "maps.google.com" ||
        parsed.hostname === "google.com")
    ) {
      return parsed.toString();
    }
  } catch {
    return DEFAULT_EMBED_URL;
  }
  return DEFAULT_EMBED_URL;
}

export default function LocationSection({ settings, section }: LocationSectionProps) {
  const embedUrl = sanitizeGoogleMapEmbedUrl(settings.google_map_embed_url);
  const [viewMode, setViewMode] = useState<"map" | "card">(embedUrl ? "map" : "card");

  if (section && !section.is_visible) return null;

  const title = section?.title || "Visit Our Location";
  const subtitle = section?.subtitle || "MANJERI, MALAPPURAM, KERALA";
  const rawMapImage = section?.image_url;
  const hasPhotoMap = Boolean(rawMapImage && !rawMapImage.endsWith(".svg"));
  const directionsUrl =
    settings.google_map_directions_url || "https://maps.google.com/?q=Manjeri,+Malappuram,+Kerala";
  const clinicPhone = settings.phone || "+91 9061-853-542";
  const clinicTelHref = `tel:${clinicPhone.replace(/[^\d+]/g, "")}`;

  const showLiveMap = viewMode === "map" && Boolean(embedUrl);

  return (
    <div className="rounded-2xl border border-[#0d3b27]/15 p-5 sm:p-8 bg-white text-stone-800 flex flex-col justify-between h-full shadow-lg">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div>
            <span className="text-[10px] font-bold tracking-[0.18em] text-emerald-800 uppercase block mb-1">
              {subtitle}
            </span>
            <h3 className="text-xl sm:text-2xl font-normal font-serif-ayur text-[#0d3b27]">
              {title}
            </h3>
          </div>

          {/* Interactive View Switcher (Live Map vs Clean Architectural Card) */}
          {embedUrl && (
            <div
              role="group"
              aria-label="Map display mode"
              className="inline-flex items-center p-0.5 rounded-full bg-[#edf3ee] border border-[#0d3b27]/12 flex-shrink-0"
            >
              <button
                type="button"
                onClick={() => setViewMode("map")}
                aria-pressed={viewMode === "map"}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  viewMode === "map"
                    ? "bg-[#0d3b27] text-white shadow-2xs"
                    : "text-[#0d3b27]/80 hover:text-[#0d3b27]"
                }`}
              >
                <Map className="w-3 h-3" />
                <span>Live Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("card")}
                aria-pressed={viewMode === "card"}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  viewMode === "card"
                    ? "bg-[#0d3b27] text-white shadow-2xs"
                    : "text-[#0d3b27]/80 hover:text-[#0d3b27]"
                }`}
              >
                <Compass className="w-3 h-3" />
                <span>Clinic Card</span>
              </button>
            </div>
          )}
        </div>

        {/* Interactive Google Map Iframe OR Architectural Pin Card */}
        <div className="relative w-full aspect-[16/9] min-h-[200px] sm:min-h-[220px] rounded-xl overflow-hidden border border-[#0d3b27]/12 mb-5 bg-gradient-to-br from-[#edf3ee] via-[#f5f8f5] to-[#e2ede5] group">
          {showLiveMap && embedUrl ? (
            <iframe
              src={embedUrl}
              title="PVS Ayurvedics Clinic Location Map — Manjeri, Kerala"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : hasPhotoMap && rawMapImage ? (
            <>
              <Image
                src={rawMapImage}
                alt="PVS Ayurvedics Manjeri Location Map"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-emerald-950/10 hover:bg-transparent transition-colors" />
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-white/95 text-[#0d3b27] border border-[#0d3b27]/15 text-xs font-bold shadow-sm hover:bg-[#0d3b27] hover:text-white transition-all duration-200 flex items-center gap-1.5 z-10"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-44 h-44 rounded-full border border-[#0d3b27]/10 flex items-center justify-center">
                <div className="w-28 h-28 rounded-full border border-[#0d3b27]/15 flex items-center justify-center bg-white/40">
                  <div className="w-12 h-12 rounded-full bg-[#0d3b27] text-white shadow-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#dfba73]" />
                  </div>
                </div>
              </div>

              <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-xs border border-[#0d3b27]/10 shadow-xs">
                <p className="text-[11px] font-bold text-[#0d3b27] leading-tight">PVS Ayurvedics</p>
                <p className="text-[10px] text-stone-500">Court Road, Manjeri</p>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-white/95 text-[#0d3b27] border border-[#0d3b27]/15 text-xs font-bold shadow-sm hover:bg-[#0d3b27] hover:text-white transition-all duration-200 flex items-center gap-1.5 z-10"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Clinic Location Details */}
        <div className="space-y-3 text-xs text-stone-600">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#0d3b27] flex-shrink-0 mt-0.5" />
            <span>{settings.address || "Court Road, Manjeri, Malappuram District, Kerala 676121"}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#0d3b27] flex-shrink-0" />
            <a href={clinicTelHref} className="hover:text-[#0d3b27] hover:underline transition-colors">
              {clinicPhone}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#0d3b27] flex-shrink-0" />
            <span>{settings.working_hours || "Mon - Sat: 9:00 AM - 7:00 PM"}</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="pt-5 mt-5 border-t border-stone-100">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl border border-[#0d3b27]/20 text-[#0d3b27] text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#edf3ee] transition-all duration-200 group"
        >
          <span>Open in Google Maps</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
