import React from "react";

interface PageHeroBandProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export default function PageHeroBand({
  eyebrow,
  title,
  description,
  children,
  rightSlot,
}: PageHeroBandProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#072213] via-[#0d3b27] to-[#11482f] text-white border-b border-[#dfba73]/25 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#dfba73]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={`${rightSlot ? "lg:col-span-7" : "lg:col-span-9"} min-w-0 space-y-5`}>
            <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-[#dfba73] uppercase">
              <span className="w-6 h-[1px] bg-[#dfba73] flex-shrink-0" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#fcfbf7] font-serif-ayur leading-[1.1]">
              {title}
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed max-w-2xl font-light">
              {description}
            </p>

            {children && (
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                {children}
              </div>
            )}
          </div>

          {rightSlot && <div className="lg:col-span-5 min-w-0">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
