import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pt } from "@/content/pt";
import { siteMetadata } from "@/lib/metadata";
import { SiteFooter, SiteHeader } from "./site";

// Páginas legais (privacidade, termos, exclusão de dados): só português, texto todo no HTML do servidor, sem motion.
export const LEGAL_UPDATED = "14 de dezembro de 2026";

// Contatos do Agente Imobiliário, repetidos nos três textos.
export const SOFIA_WA = { text: "+55 18 99793-5447", href: "https://wa.me/5518997935447" };
export const BROKER_WA = { text: "+55 18 99793-5436", href: "https://wa.me/5518997935436" };

export function legalMetadata(title: string, description: string, path: string): Metadata {
  const base = siteMetadata(pt);
  const full = `${title} | Nexa`;
  return {
    ...base,
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { ...base.openGraph, title: full, description, url: path },
    twitter: { ...base.twitter, title: full, description },
  };
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="page">
      <a className="skip" href="#conteudo">
        {pt.nav.skip}
      </a>
      <SiteHeader c={pt} home={false} />
      <main id="conteudo" className="sec legal" data-band="light">
        <article>
          <p className="label">nexa · documentos</p>
          <h1 className="h2">{title}</h1>
          <p className="legal-updated">Última atualização: {LEGAL_UPDATED}</p>
          {children}
        </article>
      </main>
      <SiteFooter c={pt} home={false} />
    </div>
  );
}

export function Wa({ to }: { to: typeof SOFIA_WA }) {
  return (
    <a href={to.href} target="_blank" rel="noopener noreferrer">
      WhatsApp {to.text}
    </a>
  );
}
