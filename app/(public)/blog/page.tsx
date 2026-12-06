import React from "react";
import Link from "next/link";
import Image from "next/image";
import PageHeroBand from "@/components/public/PageHeroBand";
import { getSiteSettings } from "@/lib/supabase/queries";
import { getAllBlogPosts, getBlogCategories } from "@/lib/blog-data";
import { buildBlogIndexJsonLd, buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, MessageCircle } from "lucide-react";

interface BlogPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

export async function generateMetadata({ searchParams }: BlogPageProps) {
  const { category = "all" } = await searchParams;
  const categories = getBlogCategories();
  const activeCat = category !== "all" ? categories.find((c) => c.slug === category) : null;

  return buildPageMetadata({
    title: activeCat
      ? `${activeCat.name} Guides | PVS Ayurvedics Health Journal`
      : "Ayurvedic Health Blog & Guides | PVS Ayurvedics Manjeri",
    description:
      "Read physician-guided Kerala Ayurvedic articles on Piles, Fistula & Fissure awareness, digestive balance, hair fall remedies, and joint comfort in English and Malayalam.",
    path: activeCat ? `/blog?category=${activeCat.slug}` : "/blog",
    image: "/images/products/pilesaaram-banner.jpg",
    imageAlt: "PVS Ayurvedics Health Journal — Manjeri, Kerala",
    keywords: [
      "Ayurveda blog Kerala",
      "Piles Fistula Fissure Ayurvedic guide",
      "പൈൽസ് ചികിത്സ ബ്ലോഗ്",
      "മൂലക്കുരു ഭക്ഷണക്രമം",
      "PVS Ayurvedics Health Journal",
    ],
  });
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { category = "all" } = await searchParams;
  const [settings, allPosts] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(getAllBlogPosts()),
  ]);

  const categories = getBlogCategories();
  const activeCat = category !== "all" ? categories.find((c) => c.slug === category) : null;
  const posts =
    category === "all"
      ? allPosts
      : allPosts.filter((p) => p.categorySlug === category);

  const featuredPost = allPosts[0];
  const doctorChatUrl = getWhatsAppLink(
    settings.whatsapp_number,
    "Hello Doctor, I read an article on the PVS Ayurvedics blog and would like personalized advice."
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    ...(activeCat ? [{ name: activeCat.name, path: `/blog?category=${activeCat.slug}` }] : []),
  ]);
  const blogJsonLd = buildBlogIndexJsonLd(allPosts);

  return (
    <div className="bg-[#fcfbf7] min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <PageHeroBand
        eyebrow="Ayurvedic Health Journal · Manjeri"
        title={activeCat ? activeCat.name : "Ayurvedic Care & Wellness Guides"}
        description="Clear, physician-reviewed articles in English and Malayalam helping families understand Piles, Fistula, Fissure care, digestion, and daily Kerala Ayurvedic routines."
        rightSlot={
          featuredPost && (
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xs border border-[#dfba73]/25 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#dfba73] uppercase inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Featured Guide</span>
                </span>
                <span className="text-[11px] font-mono text-emerald-200/80">
                  {allPosts.length} Articles
                </span>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-[#dfba73]/40 transition-all group"
              >
                <div className="relative w-16 h-16 rounded-lg bg-[#fcfbf7] border border-[#dfba73]/30 flex-shrink-0 overflow-hidden">
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.coverAlt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-[#fcfbf7] group-hover:text-[#dfba73] transition-colors line-clamp-2 leading-snug">
                    {featuredPost.title}
                  </p>
                  <p className="text-[11px] text-emerald-200/75 mt-1 truncate malayalam-text">
                    {featuredPost.malayalamSubtitle}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#dfba73] flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          )
        }
      >
        {featuredPost && (
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#dfba73] text-[#072213] text-xs font-bold tracking-wide hover:bg-[#ecd091] transition-all shadow-md group"
          >
            <span>Read Featured Guide</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        )}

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

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain pb-2 scrollbar-none">
          <Link
            href="/blog"
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              category === "all"
                ? "bg-[#0d3b27] text-white shadow-sm"
                : "bg-white text-stone-600 hover:bg-emerald-50 border border-[#0d3b27]/12"
            }`}
          >
            All Guides
          </Link>

          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/blog?category=${cat.slug}`}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                category === cat.slug
                  ? "bg-[#0d3b27] text-white shadow-sm"
                  : "bg-white text-stone-600 hover:bg-emerald-50 border border-[#0d3b27]/12"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {posts.map((post) => {
            const isWideBanner = post.coverImage.includes("banner");
            return (
              <article
                key={post.slug}
                className="group bg-white rounded-2xl border border-[#0d3b27]/12 shadow-[0_12px_32px_-16px_rgba(13,59,39,0.14)] hover:shadow-[0_20px_40px_-16px_rgba(13,59,39,0.22)] hover:border-[#0d3b27]/30 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <Link href={`/blog/${post.slug}`} className="block relative">
                    <div className="relative w-full aspect-[16/10] bg-[#fcfbf7] border-b border-[#0d3b27]/10 overflow-hidden">
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`${
                          isWideBanner ? "object-cover" : "object-contain p-4"
                        } transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>
                  </Link>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#edf3ee] border border-[#0d3b27]/10 text-[#0d3b27] font-bold uppercase tracking-wider text-[10px]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-stone-500 font-medium">
                        <Clock className="w-3 h-3 text-emerald-700" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <div className="w-8 h-[1.5px] bg-[#dfba73]" />

                    <h2 className="text-lg sm:text-xl font-normal font-serif-ayur text-[#0d3b27] leading-snug group-hover:text-[#165b33] transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-xs font-medium text-emerald-800 leading-relaxed malayalam-text">
                      {post.malayalamSubtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-3 font-light">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[#0d3b27]/10 flex items-center justify-between gap-3 text-xs">
                  <span className="text-[11px] text-stone-400 truncate">
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#0d3b27] hover:text-[#165b33] flex-shrink-0 group/link"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
