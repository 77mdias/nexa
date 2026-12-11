import type { ReactNode } from "react";
import "../../globals.css";
import { Html } from "@/components/html";
import { en } from "@/content/en";
import { siteMetadata, viewport as siteViewport } from "@/lib/metadata";

export const metadata = siteMetadata(en);
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <Html lang={en.meta.lang}>{children}</Html>;
}
