import type { Metadata, Viewport } from "next";
import type { Content } from "@/content/pt";

export const SITE_URL = "https://nexa.wdias.tech";

export function siteMetadata(c: Content): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: c.meta.path, languages: { "pt-BR": "/", en: "/en", "x-default": "/" } },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: c.meta.path,
      siteName: "Nexa",
      locale: c.meta.ogLocale,
      type: "website",
      // Prévia do link no WhatsApp, Instagram, LinkedIn etc.
      images: [{ url: c.meta.ogImage, width: 1200, height: 630, type: "image/jpeg", alt: c.meta.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description, images: [c.meta.ogImage] },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    manifest: "/site.webmanifest",
  };
}

export const viewport: Viewport = { themeColor: "#0B0F17", width: "device-width", initialScale: 1 };
