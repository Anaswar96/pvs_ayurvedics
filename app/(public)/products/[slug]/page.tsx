import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getProducts,
  getSiteSettings,
  getServices,
} from "@/lib/supabase/queries";
import { getProductWhatsAppLink } from "@/lib/utils";
import ProductCard from "@/components/public/ProductCard";
import ProductImageGallery from "@/components/public/ProductImageGallery";
import EnquirySection from "@/components/public/EnquirySection";
import {
  MessageCircle,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  Calendar,
  Sparkles,
  HelpCircle,
  ChevronDown,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductJsonLd,
  PILESAARAM_FAQS,
  serializeJsonLd,
} from "@/lib/seo";
import { getProductSymptomKeywords } from "@/lib/search-keywords";
import { getBlogPostsForProduct } from "@/lib/blog-data";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | PVS Ayurvedics",
    };
  }

  const canonicalPath = `/products/${product.slug}`;
  const title = product.meta_title || `${product.name} | PVS Ayurvedics Manjeri Kerala`;
  const description = product.meta_description || product.short_description;
  const keywords = Array.from(
    new Set([
      product.name,
      product.category?.name || "Ayurvedic Formulation",
      "PVS Ayurvedics Manjeri",
      "Kerala Ayurveda",
      ...getProductSymptomKeywords(product),
    ])
  );

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: "PVS Ayurvedics",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: product.main_image,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.main_image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, settings, allProducts, allServices] = await Promise.all([
    getProductBySlug(slug),
    getSiteSettings(),
    getProducts(),
    getServices(),
  ]);

  if (!product) {
    notFound();
  }

  const whatsappUrl = getProductWhatsAppLink(
    settings.whatsapp_number,
    product.name,
    product.sku
  );

  // Related products in the same category (or other catalog picks if category has 1 item)
  const sameCategoryProducts = allProducts.filter(
    (p) => p.id !== product.id && p.category_id === product.category_id
  );
  const relatedProducts = (
    sameCategoryProducts.length > 0
      ? sameCategoryProducts
      : allProducts.filter((p) => p.id !== product.id)
  ).slice(0, 4);

  const gallery = product.gallery_images && product.gallery_images.length > 0
    ? product.gallery_images
    : [product.main_image];

  const isPilesaaram = product.slug === "pilesaaram";
  const relatedGuides = getBlogPostsForProduct(product.slug);
  const productJsonLd = buildProductJsonLd(product);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    ...(product.category
      ? [{ name: product.category.name, path: `/products?category=${product.category.slug}` }]
      : []),
    { name: product.name, path: `/products/${product.slug}` },
  ]);
  const faqJsonLd = isPilesaaram ? buildFaqJsonLd(PILESAARAM_FAQS) : null;

  return (
    <div className="py-8 sm:py-10 lg:py-16 bg-ayur-cream min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 font-medium mb-6 sm:mb-8">
          <Link href="/" className="hover:text-[#0d3b27]">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#0d3b27]">Products</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                href={`/products?category=${product.category.slug}`}
                className="hover:text-[#0d3b27]"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[#0d3b27] font-semibold">{product.name}</span>
        </div>

        {/* Main Product Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 bg-white p-4 sm:p-10 rounded-3xl border border-emerald-900/10 shadow-sm mb-10 sm:mb-14">
          
          {/* Left: Interactive Product Images Gallery */}
          <ProductImageGallery images={gallery} productName={product.name} />

          {/* Right: Product Details & Actions */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              {/* Category & SKU Badges */}
              <div className="flex items-center gap-3 flex-wrap">
                {product.category && (
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold uppercase tracking-wider">
                    {product.category.name}
                  </span>
                )}
                {product.sku && (
                  <span className="text-xs text-stone-400 font-mono">
                    SKU: {product.sku}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Authentic Kerala Formulation
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0d3b27] font-serif-ayur leading-tight">
                {product.name}
              </h1>

              {/* Short Tagline */}
              <p className="text-base text-emerald-900/80 font-medium">
                {product.short_description}
              </p>

              {/* Full Description */}
              {product.full_description && (
                <p className="text-sm text-stone-600 leading-relaxed pt-2">
                  {product.full_description}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-stone-100 space-y-3">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#0d3b27] hover:bg-[#165b33] text-white text-sm font-bold shadow-md transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5 text-[#dfba73]" />
                  <span>Enquire / Order on WhatsApp</span>
                </a>

                <a
                  href="#book-consultation"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full border border-[#0d3b27]/25 bg-white hover:bg-[#edf3ee] text-[#0d3b27] text-sm font-semibold transition-all duration-200"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Consult Physician</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs text-stone-500 pt-2 px-1">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  100% Quality Tested
                </span>
                <span className="flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-emerald-700" />
                  Pure Natural Herbs
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  Manjeri Clinic Support
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Detailed Information Tabs / Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          
          {/* Key Ingredients */}
          {product.ingredients && product.ingredients.length > 0 && (
            <div className="ayur-card p-6 bg-white space-y-4">
              <div className="flex items-center gap-2 text-[#0d3b27]">
                <Leaf className="w-5 h-5 text-emerald-700" />
                <h3 className="text-lg font-bold font-serif-ayur">Key Ingredients</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
                {product.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {product.benefits && product.benefits.length > 0 && (
            <div className="ayur-card p-6 bg-white space-y-4">
              <div className="flex items-center gap-2 text-[#0d3b27]">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <h3 className="text-lg font-bold font-serif-ayur">Key Benefits</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
                {product.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* How to Use / Dosage */}
          {product.usage_instructions && (
            <div className="ayur-card p-6 bg-white space-y-4">
              <div className="flex items-center gap-2 text-[#0d3b27]">
                <Sparkles className="w-5 h-5 text-emerald-700" />
                <h3 className="text-lg font-bold font-serif-ayur">Directions for Use</h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.usage_instructions}
              </p>
            </div>
          )}

        </div>

        {/* Confidential Care & Frequently Asked Questions (Pilesaaram Flagship) */}
        {isPilesaaram && (
          <section className="mb-12 sm:mb-16 rounded-3xl bg-white border border-[#0d3b27]/12 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase text-emerald-800">
                <HelpCircle className="w-4 h-4 text-[#0d3b27]" />
                <span>Confidential Care &amp; Common Questions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-normal font-serif-ayur text-[#0d3b27] leading-snug">
                Frequently Asked Questions about Pilesaaram
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Clear, private answers regarding Ayurvedic support for Piles, Fistula &amp; Fissure at our Manjeri clinic.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PILESAARAM_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl bg-[#fcfbf7] border border-[#0d3b27]/10 p-5 open:border-[#0d3b27]/30 open:bg-white transition-all"
                >
                  <summary className="flex items-start justify-between gap-3 cursor-pointer list-none text-sm font-semibold text-[#0d3b27] leading-snug">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-[#b38f4d] flex-shrink-0 mt-0.5 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 pt-3 border-t border-[#0d3b27]/10 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Educational Health Guides (Topic Cluster Internal Links) */}
        {relatedGuides.length > 0 && (
          <section className="mb-12 sm:mb-16 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-emerald-800 uppercase block mb-1">
                  Ayurvedic Health Guides
                </span>
                <h2 className="text-2xl font-normal font-serif-ayur text-[#0d3b27]">
                  Learn More About Care &amp; Diet
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs font-bold text-[#0d3b27] hover:underline inline-flex items-center gap-1"
              >
                <span>Visit Health Journal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="group rounded-2xl bg-white border border-[#0d3b27]/12 hover:border-[#0d3b27]/35 p-5 sm:p-6 shadow-xs transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{guide.category}</span>
                      </span>
                      <span className="text-stone-400 font-normal normal-case">{guide.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-medium font-serif-ayur text-[#0d3b27] group-hover:text-[#165b33] transition-colors leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-emerald-800 malayalam-text">{guide.malayalamSubtitle}</p>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">{guide.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d3b27]">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* In-page Consultation Booking */}
        <div id="book-consultation" className="mb-16">
          <div className="max-w-3xl mx-auto">
            <EnquirySection
              products={allProducts}
              services={allServices}
              defaultProductInterest={product.name}
              isStandalonePage={true}
            />
          </div>
        </div>

        {/* Related Products Recommendations */}
        {relatedProducts.length > 0 && (
          <div className="pt-10 border-t border-emerald-900/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold tracking-widest text-emerald-800 uppercase block mb-1">
                  You May Also Need
                </span>
                <h2 className="text-2xl font-bold text-[#0d3b27] font-serif-ayur">
                  Complementary Formulations
                </h2>
              </div>

              <Link
                href="/products"
                className="text-xs font-bold text-[#0d3b27] hover:underline"
              >
                View All &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  whatsappNumber={settings.whatsapp_number}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
