import type { Metadata, Viewport } from "next";
import type { Content } from "@/content/pt";

export const SITE_URL = "https://nexa.wdias.tech";

export function siteMetadata(c: Content): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: c.meta.path, languages: { "pt-BR": "/", en: "/en" } },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: c.meta.path,
      siteName: "Nexa",
      locale: c.meta.ogLocale,
      type: "website",
    },
    icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  };
}

export const viewport: Viewport = { themeColor: "#0B0F17", width: "device-width", initialScale: 1 };
