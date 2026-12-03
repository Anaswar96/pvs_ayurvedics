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
    <div className="bg-white border border-[#0d3b27]/15 ayur-offset-frame-soft hover:border-[#0d3b27]/40 rounded-lg group flex flex-col justify-between overflow-hidden p-3 sm:p-5 h-full relative transition-all duration-300 hover:-translate-y-1">
      {/* Product Image Container */}
      <div>
        <Link href={`/products/${product.slug}`} className="block relative">
          <div className="relative w-full aspect-square rounded-md overflow-hidden bg-[#fcfbf7] mb-3 sm:mb-4 border border-[#0d3b27]/10 flex items-center justify-center">
            <Image
              src={product.main_image || "/images/products/herbal-hair-oil.svg"}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-2.5 sm:p-4 transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Category Tag */}
        {product.category && (
          <span className="text-[9px] sm:text-[10px] font-bold text-emerald-800 uppercase tracking-[0.14em] block mb-1 truncate">
            {product.category.name}
          </span>
        )}

        {/* Product Title */}
        <h3 className="text-sm sm:text-lg font-normal text-[#0d3b27] font-serif-ayur group-hover:text-[#165b33] transition-colors leading-snug line-clamp-2">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        {/* Short Description */}
        <p className="text-[11px] sm:text-xs text-stone-500 line-clamp-2 mt-1 sm:mt-1.5 leading-relaxed">
          {product.short_description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="pt-2.5 sm:pt-3.5 mt-3 border-t border-[#0d3b27]/10 flex items-center justify-between gap-1.5 sm:gap-2">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1 py-1 text-[11px] sm:text-xs font-semibold text-[#0d3b27] hover:text-[#165b33] group/btn transition-colors whitespace-nowrap"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full text-emerald-700 hover:bg-emerald-50 active:scale-95 transition-all"
          title={`Inquire about ${product.name} on WhatsApp`}
          aria-label={`Inquire about ${product.name} on WhatsApp`}
        >
          <MessageCircle className="w-4 h-4 fill-emerald-600/10" />
        </a>
      </div>
    </div>
  );
}
