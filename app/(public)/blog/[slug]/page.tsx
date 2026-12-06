import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/supabase/queries";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog-data";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | PVS Ayurvedics",
    };
  }

  const baseMeta = buildPageMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    imageAlt: post.coverAlt,
    keywords: post.keywords,
  });

  return {
    ...baseMeta,
    openGraph: {
      ...baseMeta.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const settings = await getSiteSettings();
  const relatedPosts = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const doctorChatUrl = getWhatsAppLink(
    settings.whatsapp_number,
    `Hello Doctor, I read "${post.title}" and would like guidance regarding my health concern.`
  );

  const articleJsonLd = buildArticleJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);
  const faqJsonLd = post.faqs.length > 0 ? buildFaqJsonLd(post.faqs) : null;
  const isWideBanner = post.coverImage.includes("banner");

  return (
    <div className="bg-[#fcfbf7] min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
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

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        {/* Visible Breadcrumb Trail + Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-500 font-medium">
            <Link href="/" className="hover:text-[#0d3b27]">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#0d3b27]">Blog</Link>
            <span>/</span>
            <Link href={`/blog?category=${post.categorySlug}`} className="text-[#0d3b27] font-semibold hover:underline">
              {post.category}
            </Link>
          </nav>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d3b27] hover:text-[#165b33] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Guides</span>
          </Link>
        </div>

        {/* Main 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Article Reading Column */}
          <article className="lg:col-span-8 min-w-0 bg-white rounded-3xl border border-[#0d3b27]/12 shadow-sm p-5 sm:p-10 space-y-8">
            <header className="space-y-4 border-b border-[#0d3b27]/10 pb-6">
              <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{post.author}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{post.readTime}</span>
                </span>
                <time dateTime={post.updatedAt}>
                  Updated{" "}
                  {new Date(post.updatedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-normal font-serif-ayur text-[#0d3b27] leading-[1.15]">
                {post.title}
              </h1>

              <p className="text-sm sm:text-base font-medium text-emerald-800 leading-relaxed malayalam-text">
                {post.malayalamSubtitle}
              </p>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light">
                {post.excerpt}
              </p>
            </header>

            {/* Cover Photo */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#fcfbf7] border border-[#0d3b27]/10">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className={isWideBanner ? "object-cover" : "object-contain p-4 sm:p-6"}
              />
            </div>

            {/* Article Body Sections */}
            <div className="space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-normal font-serif-ayur text-[#0d3b27] leading-snug">
                    {section.heading}
                  </h2>

                  <div className="space-y-3 text-sm sm:text-[15px] text-stone-700 leading-relaxed malayalam-text">
                    {section.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pt-2">
                      {section.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-[#fcfbf7] border border-[#0d3b27]/10 text-xs sm:text-sm text-stone-700 leading-relaxed malayalam-text"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Medical Disclaimer */}
            <div className="rounded-2xl bg-[#f4efe4] border border-[#0d3b27]/12 p-5 flex items-start gap-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-[#0d3b27] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#0d3b27]">Clinical Guidance Note</p>
                <p className="mt-0.5 font-light">
                  This guide is intended for general patient education and traditional Ayurvedic wellness awareness. Always consult our qualified Ayurvedic physician before starting any remedy for persistent pain, bleeding, or chronic health symptoms.
                </p>
              </div>
            </div>

            {/* Article FAQs */}
            {post.faqs.length > 0 && (
              <section className="pt-4 border-t border-[#0d3b27]/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-emerald-800">
                  <HelpCircle className="w-4 h-4 text-[#0d3b27]" />
                  <span>Common Patient Questions</span>
                </div>

                <div className="space-y-3">
                  {post.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl bg-[#fcfbf7] border border-[#0d3b27]/10 p-4 sm:p-5 open:border-[#0d3b27]/30 open:bg-white transition-all"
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
          </article>

          {/* Right Sticky Consultation & Related Remedy Sidebar */}
          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 space-y-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10472f] via-[#0d3b27] to-[#072213] text-white border border-[#dfba73]/30 p-6 sm:p-8 shadow-xl space-y-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-emerald-400/10 blur-2xl"
              />

              <div className="relative z-10 space-y-2.5">
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#dfba73] uppercase block">
                  Physician Consultation
                </span>
                <h2 className="text-2xl font-normal font-serif-ayur text-[#fcfbf7] leading-snug">
                  Chat with Our Ayurvedic Doctor
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-light">
                  Share your questions privately on WhatsApp for tailored Kerala Ayurvedic guidance from our Manjeri clinic.
                </p>
              </div>

              <a
                href={doctorChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#dfba73] text-[#072213] text-xs font-bold tracking-wide hover:bg-[#ecd091] transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Doctor</span>
              </a>

              <div className="relative z-10 pt-5 border-t border-white/15 space-y-3">
                <span className="text-[10px] font-bold tracking-[0.16em] text-emerald-200/80 uppercase block">
                  Related Formulation
                </span>
                <Link
                  href={`/products/${post.relatedProductSlug}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-[#dfba73]/40 transition-all group"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#fcfbf7] group-hover:text-[#dfba73] transition-colors truncate malayalam-text">
                      {post.relatedProductName}
                    </p>
                    <p className="text-[11px] text-emerald-100/70">View formulation details</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#dfba73] flex-shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* More Articles Strip */}
        {relatedPosts.length > 0 && (
          <section className="mt-14 sm:mt-16 pt-10 border-t border-[#0d3b27]/12 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-[0.18em] text-emerald-800 uppercase block mb-1">
                  Continue Reading
                </span>
                <h2 className="text-2xl font-normal font-serif-ayur text-[#0d3b27]">
                  More Guides from PVS Ayurvedics
                </h2>
              </div>

              <Link
                href="/blog"
                className="text-xs font-bold text-[#0d3b27] hover:underline flex-shrink-0"
              >
                All Guides &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="rounded-2xl bg-white border border-[#0d3b27]/12 p-5 hover:border-[#0d3b27]/35 shadow-xs transition-all space-y-2.5 group block"
                >
                  <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-800">
                    {item.category}
                  </span>
                  <h3 className="text-base font-medium font-serif-ayur text-[#0d3b27] group-hover:text-[#165b33] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-2">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
