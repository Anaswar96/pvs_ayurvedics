import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getServices, getSiteSettings } from "@/lib/supabase/queries";
import { getWhatsAppLink } from "@/lib/utils";
import { Stethoscope, Sparkles, Package, Users, CheckCircle2, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Holistic Ayurvedic Services & Doctor Chat | PVS Ayurvedics Manjeri",
  description:
    "Explore our Ayurvedic wellness services in Manjeri, Kerala. Chat directly with our Ayurvedic doctor on WhatsApp before your consultation.",
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getServices(),
    getSiteSettings(),
  ]);

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "sparkles":
        return <Sparkles className="w-8 h-8 text-emerald-800" />;
      case "package":
        return <Package className="w-8 h-8 text-emerald-800" />;
      case "users":
        return <Users className="w-8 h-8 text-emerald-800" />;
      case "stethoscope":
      default:
        return <Stethoscope className="w-8 h-8 text-emerald-800" />;
    }
  };

  return (
    <div className="py-8 sm:py-10 lg:py-16 bg-ayur-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs text-stone-500 font-medium">
            <Link href="/" className="hover:text-[#0d3b27]">Home</Link>
            <span>/</span>
            <span className="text-[#0d3b27] font-semibold">Services</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3b27] font-serif-ayur">
            Holistic Care for Your Well-being
          </h1>

          <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Rooted in authentic Kerala Ayurvedic tradition. Want to consult our doctor? Start by chatting directly with our Ayurvedic doctor on WhatsApp.
          </p>
        </div>

        {/* Services Detailed List */}
        <div className="space-y-6 sm:space-y-8 mb-12">
          {services.map((srv, index) => {
            const isConsultation =
              srv.slug.toLowerCase().includes("consult") ||
              srv.title.toLowerCase().includes("consult");
            const doctorChatUrl = getWhatsAppLink(
              settings.whatsapp_number,
              `Hello Doctor, I would like to consult regarding ${srv.title}.`
            );

            return (
              <div
                key={srv.id}
                id={srv.slug}
                className="bg-white p-5 sm:p-10 rounded-3xl border border-emerald-900/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center scroll-mt-24"
              >
                <div className="lg:col-span-8 space-y-4">
                  {srv.image_url && (
                    <div className="relative w-full aspect-[16/9] sm:aspect-[3/1] rounded-2xl overflow-hidden bg-stone-50 border border-stone-200 mb-2">
                      <Image
                        src={srv.image_url}
                        alt={srv.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      {getIcon(srv.icon_name)}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-emerald-800 tracking-wider uppercase">
                        Service 0{index + 1}
                      </span>
                      <h2 className="text-2xl font-bold text-[#0d3b27] font-serif-ayur">
                        {srv.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                    {isConsultation
                      ? "Speak directly with our Ayurvedic doctor on WhatsApp first to discuss your health concerns and receive personalized guidance."
                      : srv.full_description || srv.short_description}
                  </p>

                  {/* Key Benefits (hidden for consultation to avoid listing consulting procedure) */}
                  {!isConsultation && srv.benefits && srv.benefits.length > 0 && (
                    <div className="pt-2">
                      <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-2.5">
                        What to Expect:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {srv.benefits.map((b, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-stone-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Box on Right */}
                <div className="lg:col-span-4 bg-ayur-cream p-6 rounded-2xl border border-emerald-900/5 space-y-4 text-center lg:text-left">
                  <h4 className="text-sm font-bold text-[#0d3b27] font-serif-ayur">
                    Chat with Doctor First
                  </h4>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    To consult our Ayurvedic doctor, start by chatting directly with the doctor on WhatsApp.
                  </p>
                  <div className="pt-2">
                    <a
                      href={doctorChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0d3b27] text-white text-xs font-semibold hover:bg-[#165b33] transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-300" />
                      <span>Chat with Doctor</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
