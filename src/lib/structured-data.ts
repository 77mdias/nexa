import { type Content, WHATSAPP } from "@/content/pt";
import { SITE_URL } from "./metadata";

// Dados estruturados (schema.org) para o Google entender quem é a Nexa, onde fica e o que faz.
export function structuredData(c: Content) {
  const org = `${SITE_URL}/#nexa`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": org,
        name: "Nexa",
        alternateName: "Nexa Sistemas e App",
        url: `${SITE_URL}/`,
        description: c.meta.description,
        slogan: c.footer.claim,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}${c.meta.ogImage}`,
        telephone: `+${WHATSAPP}`,
        address: { "@type": "PostalAddress", addressLocality: "Presidente Prudente", addressRegion: "SP", addressCountry: "BR" },
        areaServed: { "@type": "Country", name: "Brasil" },
        founder: c.about.people.map((p) => ({
          "@type": "Person",
          name: p.name,
          image: `${SITE_URL}${p.img}`,
          sameAs: p.links.filter((l) => l.net === "Instagram").map((l) => l.href),
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.services.label,
          itemListElement: c.services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        name: "Nexa",
        url: `${SITE_URL}/`,
        inLanguage: ["pt-BR", "en"],
        publisher: { "@id": org },
      },
    ],
  };
  // "<" escapado: nenhum texto do conteúdo consegue fechar a tag <script>
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
