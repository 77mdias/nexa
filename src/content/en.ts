import { type Content, JEAN_LINKS, WILLIAM_LINKS } from "./pt";

// English version. Same shape as pt.ts (the Content type enforces it).
export const en: Content = {
  meta: {
    lang: "en",
    path: "/en",
    ogLocale: "en_US",
    title: "Nexa · Systems and Apps | Presidente Prudente, Brazil",
    description:
      "Custom systems, apps, AI automation, websites and integrations for small and mid-sized businesses. You talk to the people who build it, on WhatsApp.",
  },
  nav: {
    skip: "Skip to content",
    label: "Main",
    items: [
      { href: "#servicos", label: "Services" },
      { href: "#projetos", label: "Projects" },
      { href: "#processo", label: "Process" },
      { href: "#quem-somos", label: "About us" },
    ],
    whatsapp: "WhatsApp",
    lang: { href: "/", short: "PT", hrefLang: "pt-BR", label: "Ler esta página em português" },
  },
  whatsappText: "Hi, Nexa! I'd like to talk about a system for my business.",
  hero: {
    status: "available now · Presidente Prudente, Brazil",
    title: ["From problem", "to system."],
    keyword: "custom-built",
    lead:
      "Nexa builds systems, apps, automations and websites for small and mid-sized businesses. We learn how your business runs today and build the technology around it, no tech jargon required.",
    ctaPrimary: "Let's talk on WhatsApp",
    ctaSecondary: "See projects",
    diagram: "Illustration: your business connected to the right system by Nexa",
    from: { tag: "your-business.node", title: "Spreadsheets, notebooks and lost messages" },
    to: { tag: "system.node", title: "Everything in one place, running on its own" },
  },
  marquee: {
    items: ["custom systems", "apps", "AI automation", "sites → whatsapp", "integrations", "dashboards"],
    sr: "What we build: custom systems, apps, AI automation, websites that lead to WhatsApp, integrations and dashboards.",
  },
  services: {
    label: "services",
    title: ["What we", "build."],
    lead: "Six kinds of work and one way of working: understand the problem first, then build only what solves it. Open a service to see what's included.",
    items: [
      {
        tag: "system.flow",
        title: "Custom systems",
        text: "Sign-ups, scheduling, billing, inventory or process control: a system shaped around how your business already works, with role-based access (owner, team, customer) and built for the phone.",
      },
      {
        tag: "app.flow",
        title: "Apps",
        text: "A phone app for your customers or your field team: orders, photos, signatures and notifications, installed straight from the browser or from the app stores.",
      },
      {
        tag: "auto.flow",
        title: "Automation",
        text: "Tasks someone does by hand every day start running on their own: payment reminders, appointment confirmations, monthly reports, data copied between spreadsheets and systems.",
      },
      {
        tag: "ai.flow",
        title: "Artificial intelligence",
        text: "WhatsApp assistants that answer questions and book appointments, document and photo reading, conversation summaries, and analysis that turns your raw data into decisions.",
      },
      {
        tag: "site.flow",
        title: "Websites and landing pages",
        text: "A page that explains what you sell and takes the customer straight to your WhatsApp. Fast on phones, findable on Google, on your own domain.",
      },
      {
        tag: "api.flow",
        title: "Integrations",
        text: "We connect what you already use: WhatsApp, payments (Pix, card, boleto), spreadsheets, email and other systems, so no data gets typed twice.",
      },
    ],
    support: "After delivery: monthly support and maintenance, agreed in conversation.",
  },
  projects: {
    label: "projects",
    title: ["Systems", "in production."],
    lead: "Two products built from scratch by Nexa and in use today. Open them and try the real thing.",
    hint: "scroll to see",
    items: [
      {
        slug: "autogiro",
        name: "AutoGiro",
        tag: "autogiro.wdias.tech",
        kind: "For used-car dealers",
        text: "The dealer lists a car from the phone in about a minute and sends the customer a link with photos, price and details. The customer reaches out on WhatsApp or requests a financing quote by attaching their driver's license.",
        bullets: ["Online inventory showcase", "Direct contact on WhatsApp", "Financing requests with the license", "Monthly subscription with free trial"],
        url: "https://autogiro.wdias.tech",
        link: "Open AutoGiro",
        img: "/projetos/autogiro.webp",
        imgMobile: "/projetos/autogiro-celular.webp",
        alt: "AutoGiro home page: your cars online, with a single link.",
      },
      {
        slug: "central",
        name: "Central do Correspondente",
        tag: "central-correspondente.wdias.tech",
        kind: "For mortgage correspondents",
        text: "Tracks home financing from sign-up to the registry office: daily WhatsApp reminders, a document checklist per client, a broker portal and locked-in commission rates.",
        bullets: ["10 stages, from sign-up to registry", "12 documents per client", "Daily reminders on WhatsApp", "Portal for brokers"],
        url: "https://central-correspondente.wdias.tech",
        link: "Open Central",
        img: "/projetos/central.webp",
        imgMobile: "/projetos/central-celular.webp",
        alt: "Central do Correspondente dashboard with sample data: stalled clients, today's reminders and missing documents.",
      },
    ],
  },
  process: {
    label: "process",
    title: ["From the first hello", "to a live system."],
    lead: "It all happens in one WhatsApp chat. You talk to the people who decide and who build, with no call center in between.",
    chat: "nexa × your-business",
    messages: [
      { from: "client", who: "", text: "Hi! I track everything in spreadsheets and keep forgetting to bill people." },
      { from: "william", who: "WILLIAM · BUSINESS", text: "Let's see how it works today? Show me the spreadsheet and tell me who uses it." },
      { from: "william", who: "WILLIAM · BUSINESS", text: "Proposal ready: scope, timeline and price. Deal? It goes into a contract." },
      { from: "jean", who: "JEAN · 77MDIASDEV", text: "First preview is live. Try it on your phone and tell me what to change." },
      { from: "jean", who: "JEAN · 77MDIASDEV", text: "System published ✅ Automatic billing is on. Monthly support from here." },
    ],
    steps: [
      { n: "01", title: "Conversation", text: "William learns the problem, who uses it and what already exists." },
      { n: "02", title: "Proposal and contract", text: "Scope, timeline and price in writing, sized to your business." },
      { n: "03", title: "Build with previews", text: "Jean builds it and sends previews for you to test on your phone before it's done." },
      { n: "04", title: "Delivery and support", text: "The system goes live on your domain, with monthly support and maintenance." },
    ],
  },
  about: {
    label: "about us",
    title: ["Two brothers,", "two ends."],
    lead: "Nexa brings together the two ends every project needs: someone who understands the business and someone who writes the code. You talk to both.",
    wire: "business.node ⟷ code.node",
    people: [
      {
        name: "William",
        role: "CO-FOUNDER · BUSINESS",
        text: "Comes from real estate sales. He talks with you, understands the problem and only closes what makes sense for your budget.",
        links: WILLIAM_LINKS,
        img: "/socios/william.jpg",
        alt: "William in a navy suit with arms crossed, in an office",
        width: 680,
        height: 906,
      },
      {
        name: "Jean",
        role: "CO-FOUNDER · FORWARD DEPLOYED ENGINEER · AI ENGINEER",
        text: "Works close to the people using the software: learns how the business runs, builds the system, puts AI to work inside it and stays on after delivery.",
        links: JEAN_LINKS,
        img: "/socios/jean.jpg",
        alt: "Jean in a navy suit and white shirt, on a light background",
        width: 900,
        height: 1200,
      },
    ],
  },
  why: {
    label: "why nexa",
    title: ["Talk to the people", "who build."],
    old: "Big agency",
    new: "Nexa",
    rows: [
      { old: "You talk to an account manager who passes it on", new: "You talk directly to who decides and who codes" },
      { old: "A fixed package, full of things you don't need", new: "Only what solves your problem, custom-built" },
      { old: "Email tickets and a waiting queue", new: "A WhatsApp chat, no ticket queue" },
      { old: "List prices designed for big companies", new: "Price agreed in conversation, sized to your business" },
      { old: "Delivered and gone", new: "Monthly support and maintenance after delivery" },
    ],
  },
  faq: {
    label: "questions",
    title: ["Before you", "reach out."],
    items: [
      {
        q: "How much does it cost?",
        a: "It depends on what you need. We learn the problem in conversation, put together a proposal with scope, timeline and price, and sign a contract. There's no price list: the price fits the size of your business.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the size of what we build. The timeline is written in the proposal, and you follow along through previews from the first weeks.",
      },
      {
        q: "Do I need to understand technology?",
        a: "No. You explain how your business works; the technical side is on us. You test the previews on your own phone.",
      },
      {
        q: "Do you work with clients outside Presidente Prudente?",
        a: "Yes. We talk on WhatsApp and video calls, so we can work with businesses anywhere.",
      },
      {
        q: "What happens after the system is ready?",
        a: "It stays live on your domain. Support and maintenance are monthly: fixes, adjustments and small improvements, at an agreed price.",
      },
    ],
  },
  cta: {
    title: ["Ready to connect", "your business?"],
    lead: "Tell us the problem in one message. We'll reply and set up a call.",
    button: "Message Nexa on WhatsApp",
  },
  footer: {
    claim: "We connect technology, processes and results.",
    signature: "Systems and Apps",
    city: "Presidente Prudente, Brazil",
    contact: "WhatsApp +55 18 99793-5436",
    rights: "© 2026 Nexa",
    deploy: "deploy",
    live: "live",
  },
};
