import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  width?: number;
  height?: number;
  showText?: boolean;
  logoUrl?: string;
}

export default function Logo({
  variant = "dark",
  className = "",
  width,
  height = 54,
  logoUrl,
}: LogoProps) {
  const defaultFallback = variant === "light" ? "/images/logo-white.png" : "/images/logo.png";
  const hasCustomLogo = Boolean(logoUrl && logoUrl.trim() !== "" && logoUrl !== "/images/logo.png");
  const logoSrc = hasCustomLogo ? (logoUrl as string) : defaultFallback;
  // Actual logo aspect ratio is ~1.1514 (943 / 819)
  const renderedWidth = width ?? Math.round(height * 1.1514);

  return (
    <Link
      href="/"
      className={`inline-flex items-center group transition-transform duration-200 hover:scale-[1.03] ${className}`}
      aria-label="PVS Ayurvedics Home"
    >
      <div
        className="relative flex-shrink-0"
        style={{ width: `${renderedWidth}px`, height: `${height}px` }}
      >
        <Image
          src={logoSrc}
          alt="PVS Ayurvedics"
          fill
          priority
          sizes="120px"
          className="object-contain"
        />
      </div>
    </Link>
  );
}
