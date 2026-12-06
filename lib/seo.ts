import type { Metadata } from "next";
import type { Product, SiteSettings } from "./types";
import type { BlogPost } from "./blog-data";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://pvsayurvedics.com";
  return raw.replace(/\/+$/, "");
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  locale?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/images/hero-banner-premium.jpg",
  imageAlt = "PVS Ayurvedics — Manjeri, Kerala",
  locale = "en_IN",
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title,
      description,
      url: normalizedPath,
      siteName: "PVS Ayurvedics",
      locale,
      type: "website",
      images: [
        {
          url: image,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildMedicalClinicJsonLd(settings: SiteSettings) {
  const siteUrl = getSiteUrl();
  const sameAs = [settings.facebook_url, settings.instagram_url, settings.youtube_url].filter(
    (url): url is string => Boolean(url && url.trim().startsWith("http"))
  );

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${siteUrl}/#clinic`,
    name: settings.business_name || "PVS Ayurvedics",
    description:
      "Authentic Kerala Ayurvedic consultations, herbal dispensary, and classical formulations including Pilesaaram (പൈൽസ്സാരം) for Piles, Fistula & Fissure care in Manjeri, Malappuram.",
    url: siteUrl,
    telephone: settings.phone || "+91 9061-853-542",
    email: settings.email || "info@pvsayurvedics.com",
    logo: `${siteUrl}${settings.logo_url || "/images/logo.png"}`,
    image: `${siteUrl}/images/hero-banner-premium.jpg`,
    medicalSpecialty: "AyurvedicMedicine",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Court Road",
      addressLocality: settings.city || "Manjeri",
      addressRegion: settings.state || "Kerala",
      postalCode: settings.pincode || "676121",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.11976,
      longitude: 76.11587,
    },
    hasMap:
      settings.google_map_directions_url || "https://maps.google.com/?q=Manjeri,+Malappuram,+Kerala",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "09:30",
        closes: "13:30",
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const siteUrl = getSiteUrl();
  const productUrl = `${siteUrl}/products/${product.slug}`;
  const images = (
    product.gallery_images && product.gallery_images.length > 0
      ? product.gallery_images
      : [product.main_image]
  )
    .filter(Boolean)
    .map((img) => (img.startsWith("http") ? img : `${siteUrl}${img}`));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.full_description || product.short_description,
    sku: product.sku || undefined,
    category: product.category?.name || "Ayurvedic Formulation",
    image: images,
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: "PVS Ayurvedics",
    },
    ...(typeof product.price === "number" && product.price > 0
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: product.price,
            availability: product.in_stock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
            url: productUrl,
          },
        }
      : {}),
  };
}

export const PILESAARAM_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "What conditions is Pilesaaram (പൈൽസ്സാരം) intended for?",
    answer:
      "Pilesaaram is formulated at PVS Ayurvedics according to traditional Kerala Ayurvedic principles for holistic support in Piles (Hemorrhoids / മൂലക്കുരു), Anal Fistula (ഫിസ്റ്റുല), and Anal Fissure (ഫിഷർ) care.",
  },
  {
    question: "Can I discuss my symptoms confidentially with the Ayurvedic doctor before ordering?",
    answer:
      "Yes. Because anorectal conditions require privacy and individualized guidance, you can start a confidential 1-on-1 chat directly with our Ayurvedic physician on WhatsApp (+91 94968 33542) before ordering or visiting.",
  },
  {
    question: "Do I need to visit the Manjeri clinic in person?",
    answer:
      "You can either visit our clinic on Court Road, Manjeri, Malappuram (Mon–Sat: 9:00 AM – 7:00 PM) or connect online via WhatsApp for personalized advice and product guidance.",
  },
  {
    question: "How should Pilesaaram be taken safely?",
    answer:
      "Dosage and duration depend on your individual body constitution (Prakriti), digestive strength, and symptoms. Please follow our Ayurvedic physician's personalized dosage, dietary, and lifestyle guidance.",
  },
];

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const coverUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${siteUrl}${post.coverImage}`;
  const wordCount = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets || [])])
    .join(" ")
    .trim()
    .split(/\s+/).length;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    alternativeHeadline: post.malayalamSubtitle,
    description: post.excerpt,
    image: [coverUrl],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount,
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "Blog",
      "@id": `${siteUrl}/blog#blog`,
      name: "PVS Ayurvedics Health Journal",
      url: `${siteUrl}/blog`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "PVS Ayurvedics",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.png`,
      },
    },
  };
}

export function buildBlogIndexJsonLd(posts: BlogPost[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    name: "PVS Ayurvedics Ayurvedic Health Journal",
    description:
      "Educational Kerala Ayurvedic guides covering Piles, Fistula, Fissure awareness, digestion, hair care, and joint mobility.",
    url: `${siteUrl}/blog`,
    publisher: {
      "@type": "Organization",
      name: "PVS Ayurvedics",
      url: siteUrl,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
    })),
  };
}
