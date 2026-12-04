"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const validImages = images.filter(Boolean);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeSrc = validImages[selectedIndex] || validImages[0] || "/images/products/pilesaaram.jpg";

  return (
    <div className="lg:col-span-5 min-w-0 space-y-4">
      <div className="relative w-full aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-white border border-[#0d3b27]/10 flex items-center justify-center p-4 sm:p-6">
        <Image
          src={activeSrc}
          alt={productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-contain p-4 sm:p-6 transition-transform duration-500 hover:scale-105"
        />
      </div>

      {validImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {validImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${productName} image ${idx + 1}`}
              className={`relative w-20 h-20 rounded-xl overflow-hidden bg-white border-2 flex-shrink-0 transition-all ${
                selectedIndex === idx
                  ? "border-[#0d3b27] shadow-sm"
                  : "border-stone-200 hover:border-[#0d3b27]/40"
              }`}
            >
              <Image
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                fill
                sizes="80px"
                className="object-contain p-1.5"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
