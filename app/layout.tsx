import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { site } from "@/lib/site";

// Plus Jakarta Sans is stored in app/fonts, so the site never depends on
// Google's servers and the font loads instantly.
const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default:
      "Elimatex Solutions | Software Development, POS & IoT Solutions in Kenya",
    template: "%s | Elimatex Solutions",
  },

  description:
    "Elimatex Solutions provides professional software development, website design, POS systems, inventory management, e-commerce, IoT solutions, AI integration and business automation services in Kenya.",

  applicationName: "Elimatex Solutions",

  keywords: [
    "software development Kenya",
    "software development Nairobi",
    "web development Kenya",
    "website design Nairobi",
    "custom software development Kenya",
    "POS systems Kenya",
    "POS software Nairobi",
    "inventory management software Kenya",
    "ecommerce website development Kenya",
    "M-Pesa integration Kenya",
    "IoT solutions Kenya",
    "business automation Kenya",
    "web hosting Kenya",
    "bulk SMS Kenya",
    "AI integration Kenya",
    "technology consulting Kenya",
    "insurance management software Kenya",
  ],

  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "Elimatex Solutions",
    title:
      "Elimatex Solutions | Software Development, POS & IoT Solutions",
    description:
      "We build websites, custom business software, POS systems, inventory platforms, IoT solutions and AI-powered business automation for organisations in Kenya.",
    url: site.url,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Elimatex Solutions - Software, POS, IoT and Digital Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Elimatex Solutions | Software Development, POS & IoT Solutions",
    description:
      "Websites, custom software, POS, IoT and AI-powered business solutions in Kenya.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};



export const viewport: Viewport = {
  themeColor: "#1E1B4B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-cream font-sans leading-relaxed text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
