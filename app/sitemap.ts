import { MetadataRoute } from "next";
import { getProducts } from "@/lib/supabase/queries";
import { getAllBlogPosts } from "@/lib/blog-data";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const [products, blogPosts] = await Promise.all([
    getProducts(),
    Promise.resolve(getAllBlogPosts()),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
      images: [`${baseUrl}/images/hero-banner-premium.jpg`],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${baseUrl}/images/about-doctor.jpg`],
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
      images: [`${baseUrl}/images/products/pilesaaram.jpg`],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${baseUrl}/images/products/pilesaaram-banner.jpg`],
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/enquiry`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((prod) => {
    const productImages = (
      prod.gallery_images && prod.gallery_images.length > 0
        ? prod.gallery_images
        : [prod.main_image]
    )
      .filter(Boolean)
      .map((img) => (img.startsWith("http") ? img : `${baseUrl}${img}`));

    return {
      url: `${baseUrl}/products/${prod.slug}`,
      lastModified: new Date(prod.updated_at || new Date()),
      changeFrequency: "weekly",
      priority: prod.slug === "pilesaaram" ? 0.95 : 0.8,
      ...(productImages.length > 0 ? { images: productImages } : {}),
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
    images: [post.coverImage.startsWith("http") ? post.coverImage : `${baseUrl}${post.coverImage}`],
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
