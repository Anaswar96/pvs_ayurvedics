import React from "react";
import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import FloatingWhatsApp from "@/components/public/FloatingWhatsApp";
import { getSiteSettings, getNavigationItems, getProducts } from "@/lib/supabase/queries";
import { getProductSymptomKeywords } from "@/lib/search-keywords";
import { buildMedicalClinicJsonLd, serializeJsonLd } from "@/lib/seo";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, navigationItems, products] = await Promise.all([
    getSiteSettings(),
    getNavigationItems(),
    getProducts({ featuredOnly: false }),
  ]);

  const searchProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    short_description: p.short_description,
    main_image: p.main_image,
    categoryName: p.category?.name || null,
    benefits: p.benefits || [],
    ingredients: p.ingredients || [],
    symptoms: getProductSymptomKeywords(p),
  }));

  const clinicJsonLd = buildMedicalClinicJsonLd(settings);

  return (
    <div id="top" className="flex flex-col min-h-screen w-full overflow-x-clip bg-ayur-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(clinicJsonLd) }}
      />
      {/* Main Header & Navbar */}
      <Header
        settings={settings}
        navigationItems={navigationItems}
        searchProducts={searchProducts}
      />

      {/* Page Content */}
      <main className="flex-1 w-full min-w-0 overflow-x-clip">{children}</main>

      {/* Floating WhatsApp Action Button (Sticky on right corner of every page) */}
      <FloatingWhatsApp
        phoneNumber={settings.whatsapp_number}
        message={settings.whatsapp_default_message || "Hello PVS Ayurvedics, I would like to inquire about your Ayurvedic treatments and products."}
        buttonLabel={settings.whatsapp_button_label || "Chat with Us"}
        enabled={settings.whatsapp_sticky_enabled !== false}
      />

      {/* Footer */}
      <Footer settings={settings} />
    </div>
  );
}
