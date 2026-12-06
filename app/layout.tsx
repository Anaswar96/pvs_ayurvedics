import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Anek_Malayalam } from "next/font/google";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const anekMalayalam = Anek_Malayalam({
  subsets: ["malayalam", "latin"],
  variable: "--font-malayalam",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0d3b27",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "PVS Ayurvedics | Ayurvedic Clinic & Pilesaaram Care — Manjeri, Kerala",
    template: "%s",
  },
  description:
    "Authentic Kerala Ayurvedic consultations and classical formulations in Manjeri, Malappuram. Featuring Pilesaaram (പൈൽസ്സാരം) for Piles, Fistula & Fissure care alongside holistic herbal wellness.",
  keywords: [
    "PVS Ayurvedics",
    "Pilesaaram",
    "പൈൽസ്സാരം",
    "Piles Ayurvedic medicine Kerala",
    "Fistula Ayurvedic care Manjeri",
    "Fissure Ayurvedic treatment Malappuram",
    "പൈൽസ് ആയുർവേദ ചികിത്സ",
    "മൂലക്കുരു ആയുർവേദ മരുന്ന്",
    "Ayurvedic clinic Manjeri",
    "Ayurvedic products Malappuram",
    "Kerala Ayurveda",
    "Herbal Hair Oil",
  ],
  authors: [{ name: "PVS Ayurvedics" }],
  creator: "PVS Ayurvedics",
  publisher: "PVS Ayurvedics",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "PVS Ayurvedics | Ayurvedic Clinic & Pilesaaram Care — Manjeri, Kerala",
    description:
      "Pure Kerala Ayurvedic consultations, personalized physician care, and herbal formulations including Pilesaaram in Manjeri, Malappuram.",
    url: "/",
    siteName: "PVS Ayurvedics",
    images: [
      {
        url: "/images/hero-banner-premium.jpg",
        width: 1200,
        height: 630,
        alt: "PVS Ayurvedics Manjeri Kerala",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PVS Ayurvedics | Ayurvedic Clinic & Pilesaaram Care — Manjeri",
    description:
      "Authentic Kerala Ayurvedic care and formulations including Pilesaaram for Piles, Fistula & Fissure in Manjeri, Malappuram.",
    images: ["/images/hero-banner-premium.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${anekMalayalam.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-ayur-cream text-stone-800">
        {children}
      </body>
    </html>
  );
}
