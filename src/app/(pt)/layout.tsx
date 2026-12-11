import type { ReactNode } from "react";
import "../globals.css";
import { Html } from "@/components/html";
import { pt } from "@/content/pt";
import { siteMetadata, viewport as siteViewport } from "@/lib/metadata";

export const metadata = siteMetadata(pt);
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <Html lang={pt.meta.lang}>{children}</Html>;
}
