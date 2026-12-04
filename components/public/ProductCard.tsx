import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Product } from "@/lib/types";
import { getProductWhatsAppLink } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  whatsappNumber?: string;
}

export default function ProductCard({
  product,
  whatsappNumber = "+919496833542",
}: ProductCardProps) {
  const whatsappUrl = getProductWhatsAppLink(
    whatsappNumber,
    product.name,
    product.sku
  );

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#10472f] via-[#0d3b27] to-[#072213] text-white border border-[#dfba73]/25 shadow-[0_14px_34px_-16px_rgba(7,34,19,0.45)] hover:shadow-[0_22px_44px_-14px_rgba(7,34,19,0.65)] hover:border-[#dfba73]/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full">
      {/* Top Metallic Gold Hairline + Ambient Botanical Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#dfba73]/80 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-emerald-400/10 blur-2xl"
      />

      <div className="relative z-10 p-2.5 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Framed Ivory Product Pedestal */}
          <Link href={`/products/${product.slug}`} className="block relative">
            <div className="relative w-full aspect-[11/10] rounded-xl overflow-hidden bg-[#fcfbf7] mb-2.5 sm:mb-4 border border-[#dfba73]/30 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.4)] flex items-center justify-center">
              <Image
                src={product.main_image || "/images/products/herbal-hair-oil.svg"}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-contain p-2.5 sm:p-3.5 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Subtle Editorial Gold Divider */}
          <div className="w-7 h-[1.5px] bg-[#dfba73]/80 mb-2.5 transition-all duration-300 group-hover:w-12" />

          {/* Category Tag */}
          {product.category && (
            <span className="text-[9px] sm:text-[10px] font-bold text-[#dfba73] uppercase tracking-[0.14em] block mb-1 truncate">
              {product.category.name}
            </span>
          )}

          {/* Product Title */}
          <h3 className="text-sm sm:text-[17px] font-normal text-[#fcfbf7] font-serif-ayur group-hover:text-[#dfba73] transition-colors leading-snug line-clamp-2">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          {/* Short Description */}
          <p className="text-[11px] sm:text-xs text-emerald-100/80 line-clamp-2 mt-1.5 leading-relaxed font-light">
            {product.short_description}
          </p>
        </div>

        {/* Velvet Action Footer */}
        <div className="pt-2.5 sm:pt-3 mt-3 sm:mt-4 border-t border-white/15 flex items-center justify-between gap-1 sm:gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 py-1 text-[10.5px] sm:text-xs font-semibold text-[#dfba73] hover:text-[#f1d59a] group/btn transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#dfba73] text-[#072213] hover:bg-[#ecd091] shadow-sm flex items-center justify-center active:scale-95 transition-all flex-shrink-0"
            title={`Inquire about ${product.name} on WhatsApp`}
            aria-label={`Inquire about ${product.name} on WhatsApp`}
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
