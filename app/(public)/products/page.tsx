import React from "react";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/public/ProductCard";
import PageHeroBand from "@/components/public/PageHeroBand";
import { getProducts, getCategories, getSiteSettings } from "@/lib/supabase/queries";
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/utils";
import { Search, Filter, MessageCircle, ArrowRight, ArrowUpRight, Leaf } from "lucide-react";

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
  }>;
}

export async function generateMetadata({ searchParams }: ProductsPageProps) {
  const { category = "all" } = await searchParams;
  const categories = await getCategories();
  const activeCat = category !== "all" ? categories.find((c) => c.slug === category) : null;

  return buildPageMetadata({
    title: activeCat
      ? `${activeCat.name} | PVS Ayurvedics Formulations`
      : "Ayurvedic Products & Pilesaaram Catalogue | PVS Ayurvedics Manjeri",
    description:
      activeCat?.description ||
      "Explore authentic Kerala Ayurvedic formulations including Pilesaaram (പൈൽസ്സാരം) for Piles, Fistula & Fissure alongside hair, joint, immunity, and digestive care.",
    path: activeCat ? `/products?category=${activeCat.slug}` : "/products",
    image: activeCat?.image_url && !activeCat.image_url.endsWith(".svg") ? activeCat.image_url : "/images/products/pilesaaram.jpg",
    imageAlt: activeCat ? activeCat.name : "Pilesaaram & Ayurvedic Formulations — PVS Ayurvedics",
    keywords: [
      "Pilesaaram",
      "പൈൽസ്സാരം",
      "PVS Ayurvedics products",
      "Ayurvedic medicine for Piles Fistula Fissure",
      "Kerala Ayurvedic formulations Manjeri",
    ],
  });
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category = "all", search = "", sort = "default" } = await searchParams;

  const [categories, settings, rawProducts] = await Promise.all([
    getCategories(),
    getSiteSettings(),
    getProducts({
      categorySlug: category !== "all" ? category : undefined,
      search: search || undefined,
    }),
  ]);

  const products = [...rawProducts];
  if (sort === "name-asc") {
    products.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "name-desc") {
    products.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sort === "price-asc") {
    products.sort((a, b) => (a.price || 0) - (b.price || 0));
  } else if (sort === "price-desc") {
    products.sort((a, b) => (b.price || 0) - (a.price || 0));
  }

  const currentCategory = categories.find((c) => c.slug === category);
  const doctorChatUrl = getWhatsAppLink(
    settings.whatsapp_number,
    "Hello Doctor, I would like guidance on selecting the right Ayurvedic formulation."
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    ...(currentCategory ? [{ name: currentCategory.name, path: `/products?category=${currentCategory.slug}` }] : []),
  ]);

  return (
    <div className="bg-[#fcfbf7] min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <PageHeroBand
        eyebrow="Authentic Kerala Formulations · Manjeri"
        title={currentCategory ? currentCategory.name : "Pure Ayurvedic Formulations"}
        description={
          currentCategory?.description ||
          "Rooted in classical Kerala Ayurvedic principles. Pure herbal formulations crafted for everyday health and family vitality."
        }
        rightSlot={
          <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xs border border-[#dfba73]/25 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#dfba73] uppercase inline-flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" />
                <span>Main Formulation</span>
              </span>
              <span className="text-[11px] font-mono text-emerald-200/80">
                {products.length} {products.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            <Link
              href="/products/pilesaaram"
              className="flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-[#dfba73]/40 transition-all group"
            >
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-[#fcfbf7] border border-[#dfba73]/30 flex-shrink-0 overflow-hidden p-1">
                <Image
                  src="/images/products/pilesaaram.jpg"
                  alt="Pilesaaram (പൈൽസ്സാരം)"
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#fcfbf7] group-hover:text-[#dfba73] transition-colors truncate malayalam-text">
                  പൈൽസ്സാരം • Pilesaaram
                </p>
                <p className="text-[11px] text-emerald-100/75 mt-0.5 line-clamp-2">
                  Ayurvedic care for Piles, Fistula &amp; Fissure
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#dfba73] flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        }
      >
        <Link
          href="/products/pilesaaram"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#dfba73] text-[#072213] text-xs font-bold tracking-wide hover:bg-[#ecd091] transition-all shadow-md group"
        >
          <span>Explore Pilesaaram</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>

        <a
          href={doctorChatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#dfba73]" />
          <span>Chat with Doctor</span>
        </a>
      </PageHeroBand>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        {/* Filter & Search Bar Controls */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-[#0d3b27]/12 shadow-[0_10px_28px_-16px_rgba(13,59,39,0.12)] mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input Form */}
            <form action="/products" method="GET" className="relative w-full md:w-96 flex items-center">
              {category !== "all" && <input type="hidden" name="category" value={category} />}
              <input
                type="text"
                name="search"
                defaultValue={search}
                placeholder="Search formulations or symptoms..."
                className="w-full pl-5 pr-14 py-2.5 text-base sm:text-sm bg-stone-50 border border-[#0d3b27]/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0d3b27]/20 focus:border-[#0d3b27] focus:bg-white transition-all"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 w-8 h-8 flex items-center justify-center bg-gradient-to-r from-[#0d3b27] to-[#165b33] text-white rounded-full shadow-sm hover:shadow-md hover:brightness-110 active:scale-95 transition-all"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Results Count & Clear Filter */}
            <div className="flex items-center gap-4 text-xs text-stone-500 w-full md:w-auto justify-between md:justify-end">
              <span>Showing <strong>{products.length}</strong> products</span>
              {(category !== "all" || search) && (
                <Link
                  href="/products"
                  className="text-emerald-800 font-semibold hover:underline"
                >
                  Reset Filters
                </Link>
              )}
            </div>
          </div>

          {/* Category Pills Strip */}
          <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain pt-2 border-t border-stone-100 scrollbar-none">
            <Link
              href="/products"
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                category === "all"
                  ? "bg-[#0d3b27] text-white shadow-sm"
                  : "bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              All Categories
            </Link>

            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}${search ? `&search=${encodeURIComponent(search)}` : ""}`}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  category === cat.slug
                    ? "bg-[#0d3b27] text-white shadow-sm"
                    : "bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="p-12 sm:p-16 text-center bg-white rounded-3xl border border-dashed border-stone-300 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#0d3b27] flex items-center justify-center mx-auto">
              <Filter className="w-8 h-8 opacity-60" />
            </div>
            <h3 className="text-lg font-bold font-serif-ayur text-[#0d3b27]">No products available yet.</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              {search
                ? `No products matched "${search}". Try searching for another herb or resetting filters.`
                : "Products in this category are being prepared by our Ayurvedic pharmacy."}
            </p>
            <Link
              href="/products"
              className="inline-block px-5 py-2 rounded-full bg-[#0d3b27] text-white text-xs font-semibold hover:bg-[#165b33]"
            >
              View All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings.whatsapp_number}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
