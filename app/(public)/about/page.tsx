import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Leaf, Award, Users, Trees, ShieldCheck, HeartHandshake, MapPin, ArrowRight } from "lucide-react";
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "ഞങ്ങളെക്കുറിച്ച് & പാരമ്പര്യം | പി.വി.എസ് ആയുർവേദിക്സ് മഞ്ചേരി",
  description:
    "മലപ്പുറം മഞ്ചേരിയിലെ പി.വി.എസ് ആയുർവേദിക്സിനെക്കുറിച്ച് അറിയുക. തനത് കേരളീയ ആയുർവേദ പാരമ്പര്യത്തിലും ശുദ്ധമായ ഔഷധക്കൂട്ടുകളിലും അധിഷ്ഠിതമായ സമഗ്ര ആരോഗ്യ പരിചരണം.",
  path: "/about",
  image: "/images/about-doctor.jpg",
  imageAlt: "പി.വി.എസ് ആയുർവേദിക്സ് മഞ്ചേരി ചികിത്സാ പരിചരണം",
  locale: "ml_IN",
  keywords: [
    "പി.വി.എസ് ആയുർവേദിക്സ് മഞ്ചേരി",
    "PVS Ayurvedics Manjeri",
    "ആയുർവേദ ക്ലിനിക്ക് മലപ്പുറം",
    "പൈൽസ് ആയുർവേദ ചികിത്സ",
    "പൈൽസ്സാരം",
  ],
});

export default function AboutPage() {
  const coreValues = [
    {
      title: "പ്രകൃതിദത്ത ചേരുവകൾ",
      desc: "കൃത്രിമ രാസവസ്തുക്കളില്ലാതെ, പ്രാചീന ആയുർവേദ ഗ്രന്ഥങ്ങൾ പ്രകാരം ശുദ്ധമായ വനൗഷധികളും ചെറുചൂടിൽ ആട്ടിയ എണ്ണകളും ഉപയോഗിച്ചാണ് ഔഷധങ്ങൾ തയ്യാറാക്കുന്നത്.",
      icon: Leaf,
    },
    {
      title: "ഗുണനിലവാരത്തിലുള്ള ശ്രദ്ധ",
      desc: "പരിചയസമ്പന്നരായ ആയുർവേദ വൈദ്യന്മാരുടെ സൂക്ഷ്മമായ മേൽനോട്ടത്തിൽ, പരമ്പരാഗത കഷായ-തൈല പാകവിധികൾ പാലിച്ചാണ് ഓരോ ഔഷധക്കൂട്ടും ഒരുക്കുന്നത്.",
      icon: Award,
    },
    {
      title: "വ്യക്തികേന്ദ്രീകൃത പരിചരണം",
      desc: "ഓരോ വ്യക്തിയുടെയും ശരീരപ്രകൃതി മനസ്സിലാക്കി, അസുഖങ്ങളെ ശ്രദ്ധയോടെ കേട്ട്, അനുയോജ്യമായ ആഹാരക്രമവും ജീവിതശൈലി നിർദ്ദേശങ്ങളും നൽകുന്നു.",
      icon: Users,
    },
    {
      title: "കുടുംബാരോഗ്യ കരുതൽ",
      desc: "മലപ്പുറം മഞ്ചേരിയിൽ വേരൂന്നിയ ഞങ്ങൾ, തനത് ആയുർവേദത്തിന്റെ നന്മ എല്ലാ കുടുംബങ്ങളിലേക്കും പ്രാപ്യമാക്കാൻ പ്രതിജ്ഞാബദ്ധരാണ്.",
      icon: Trees,
    },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <div className="py-8 sm:py-10 lg:py-16 bg-ayur-cream min-h-screen malayalam-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
        
        {/* Header & Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-wider text-emerald-800 block">
            ഞങ്ങളുടെ കഥ, പാരമ്പര്യം &amp; സമീപനം
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3b27] leading-snug">
            പാരമ്പര്യത്തിൽ വേരൂന്നിയത്, തലമുറകളോളം കരുതൽ
          </h1>

          <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            പി.വി.എസ് ആയുർവേദിക്സിൽ, കേരളീയ ആയുർവേദത്തിന്റെ കാലാതീതമായ ജ്ഞാനം പ്രകൃതിദത്തമായ ഔഷധങ്ങളിലൂടെയും ശ്രദ്ധാപൂർണ്ണമായ മാർഗ്ഗനിർദ്ദേശങ്ങളിലൂടെയും നിങ്ങളുടെ ദൈനംദിന ജീവിതത്തിലേക്ക് ഞങ്ങൾ എത്തിക്കുന്നു.
          </p>
        </div>

        {/* Legacy & Visual Section */}
        <div id="heritage" className="bg-white p-5 sm:p-12 rounded-3xl border border-emerald-900/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center scroll-mt-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold tracking-wider">
              തനത് കേരളീയ ആയുർവേദം
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3b27] leading-snug">
              മഞ്ചേരിയിലെ പ്രകൃതിചികിത്സാ പാരമ്പര്യം
            </h2>

            <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
              <p>
                ലോകമെമ്പാടും തനത് ആയുർവേദത്തിന്റെ ഈറ്റില്ലമായി കേരളം ആദരിക്കപ്പെടുന്നു. സമൃദ്ധമായ മൺസൂണും, പശ്ചിമഘട്ടത്തിലെ ഫലഭൂയിഷ്ഠമായ മണ്ണും, തലമുറകളായി കൈമാറിവന്ന വൈദ്യപാരമ്പര്യവും നൂറ്റാണ്ടുകളുടെ സൗഖ്യജ്ഞാനം കാത്തുസൂക്ഷിക്കുന്നു.
              </p>
              <p>
                ഏവർക്കും ശുദ്ധവും ഫലപ്രദവും ശാസ്ത്രീയവുമായ ആയുർവേദ പരിചരണം ലഭ്യമാക്കുക എന്ന വ്യക്തമായ ലക്ഷ്യത്തോടെയാണ് <strong>പി.വി.എസ് ആയുർവേദിക്സ്</strong> സ്ഥാപിതമായത്. തനത് തൈലങ്ങളും കഷായങ്ങളും മുതൽ വിദഗ്ദ്ധ വൈദ്യന്മാരുടെ കരുതലോടെയുള്ള ചികിത്സാ നിർദ്ദേശങ്ങൾ വരെ പ്രകൃതിയുടെ സന്തുലിതാവസ്ഥയെ മാനിച്ചാണ് ഒരുക്കിയിരിക്കുന്നത്.
              </p>
              <p>
                ദീർഘകാല സന്ധി വേദനയ്ക്കോ, ദഹനപ്രശ്നങ്ങൾക്കോ, കാലാവസ്ഥാ മാറ്റങ്ങളാലുണ്ടാകുന്ന ശ്വാസകോശ അസ്വസ്ഥതകൾക്കോ ആശ്വാസം തേടുകയാണെങ്കിലും, ആരോഗ്യമുള്ള മുടിക്കും തിളങ്ങുന്ന ചർമ്മത്തിനും വേണ്ടിയായാലും മഞ്ചേരിയിലെ ഞങ്ങളുടെ കേന്ദ്രം പ്രകൃതിദത്തമായ സൗഖ്യത്തിനുള്ള നിങ്ങളുടെ വിശ്വസ്ത ഇടമാണ്.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-stone-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>സാക്ഷ്യപ്പെടുത്തിയ ശുദ്ധ ചേരുവകൾ</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-emerald-700" />
                <span>വ്യക്തിഗത പരിചരണം</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-[540px] mx-auto lg:ml-auto lg:mr-0 aspect-[1024/935] rounded-3xl overflow-hidden shadow-lg border border-emerald-900/10 bg-ayur-cream group">
              <Image
                src="/images/about-doctor.jpg"
                alt="പി.വി.എസ് ആയുർവേദിക്സ് ചികിത്സാ പരിചരണം"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                priority
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Our Approach & 4 Core Pillars */}
        <div id="approach" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold tracking-wider text-emerald-800 block">
              ഞങ്ങളുടെ സമീപനവും അടിസ്ഥാന തത്വങ്ങളും
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3b27] leading-snug">
              നിങ്ങളുടെ ആരോഗ്യം ഞങ്ങൾ എങ്ങനെ പരിപാലിക്കുന്നു
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              കേരളീയ ആയുർവേദത്തിന്റെ ക്ലാസിക്കൽ അറിവും വ്യക്തിഗതമായ കരുതലും സമന്വയിപ്പിച്ച്, രോഗത്തിന്റെ മൂലകാരണം കണ്ടെത്തി ശാശ്വതമായ സൗഖ്യവും കുടുംബാരോഗ്യവും ഉറപ്പാക്കുന്നതാണ് ഞങ്ങളുടെ സമീപനം.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div key={idx} className="ayur-card p-6 bg-white space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0d3b27]">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 leading-relaxed mt-2">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinic Location & CTA Banner */}
        <div className="bg-[#0d3b27] text-white p-6 sm:p-12 rounded-3xl relative overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>മഞ്ചേരി, മലപ്പുറം, കേരളം</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
              മഞ്ചേരിയിലെ പി.വി.എസ് ആയുർവേദിക്സ് സന്ദർശിക്കൂ
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl leading-relaxed">
              പരിചയസമ്പന്നരായ ആയുർവേദ വൈദ്യന്മാരുടെ സ്നേഹപൂർണ്ണമായ മാർഗ്ഗനിർദ്ദേശവും ശുദ്ധമായ ഔഷധശാലയും നേരിട്ട് അനുഭവിച്ചറിയൂ.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white text-[#0d3b27] text-xs font-bold hover:bg-emerald-50 transition-colors"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full border border-emerald-400/30 text-white text-xs font-semibold hover:bg-emerald-900/40 transition-colors"
            >
              <span>Get Directions</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
