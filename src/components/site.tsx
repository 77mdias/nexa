import type { CSSProperties, ReactNode } from "react";
import { type Content, whatsappUrl } from "@/content/pt";
import { structuredData } from "@/lib/structured-data";
import { Motion } from "./motion";
import { ParticleTitle } from "./particle-title";

// A página inteira (mapa em docs/design/DESIGN.md §4). Faixas noite/papel: data-band="light" troca as variáveis.
const i = (n: number) => ({ "--i": n }) as CSSProperties;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function SectionHead({ label, title, lead }: { label: string; title: string[]; lead?: string }) {
  return (
    <header className="sec-head" data-reveal>
      <div>
        <p className="label">{label}</p>
        <h2 className="h2">
          {title[0]} <strong>{title[1]}</strong>
        </h2>
      </div>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

function Lockup({ signature }: { signature?: string }) {
  return (
    <span className="lockup">
      <img src="/nexa-simbolo.svg" alt="" width={300} height={175} />
      <b className="lockup-word">
        NE<span>X</span>A
      </b>
      {signature && <small>{signature}</small>}
    </span>
  );
}

function Globe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

// Mesmos desenhos do ateliesys (src/components: SOCIAL_ICONS).
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path
        fill="currentColor"
        stroke="none"
        transform="translate(7.4 7) scale(.4)"
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function Band({ id, light, className = "", children }: { id?: string; light?: boolean; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`sec ${className}`} data-band={light ? "light" : undefined}>
      <span className="thread-node" aria-hidden="true" />
      {children}
    </section>
  );
}

// Cabeçalho e rodapé do site, também usados nas páginas legais (home=false: âncoras levam à home, sem troca de idioma).
export function SiteHeader({ c, home = true }: { c: Content; home?: boolean }) {
  const lang = c.nav.lang;
  const wa = whatsappUrl(c.whatsappText);
  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label={c.nav.label}>
        <a className="nav-logo" href={c.meta.path} aria-label="Nexa">
          <Lockup />
        </a>
        <ul className="nav-links">
          {c.nav.items.map((item) => (
            <li key={item.href}>
              <a href={home ? item.href : c.meta.path + item.href} data-spy={item.href.slice(1)} data-t={item.label}>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        {home && (
          <a className="nav-lang" href={lang.href} hrefLang={lang.hrefLang} lang={lang.hrefLang} aria-label={lang.label}>
            <Globe />
            {lang.short}
          </a>
        )}
        <a className="nav-cta" href={wa} {...external}>
          {c.nav.whatsapp}
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter({ c, home = true }: { c: Content; home?: boolean }) {
  const lang = c.nav.lang;
  return (
    <footer className="footer">
      {home && <span className="thread-node" aria-hidden="true" />}
      <div className="footer-top">
        <Lockup signature={c.footer.signature} />
        <p className="footer-claim">{c.footer.claim}</p>
        <ul className="footer-list">
          {c.about.people.map((p) => (
            <li key={p.name} className="footer-person">
              <b>{p.name}</b>
              {p.links.map((l) => (
                <a key={l.href} href={l.href} aria-label={`${l.net} ${l.text} (${p.name})`} {...external}>
                  {l.net === "WhatsApp" ? <WhatsAppIcon /> : <InstagramIcon />}
                  {l.text}
                </a>
              ))}
            </li>
          ))}
          <li>{c.footer.city}</li>
          <li>
            <a href="https://atrio.wdias.tech/privacidade">{c.footer.privacy}</a>
          </li>
          <li>
            <a href="https://atrio.wdias.tech/termos">{c.footer.terms}</a>
          </li>
          {home && (
            <li>
              <a href={lang.href} hrefLang={lang.hrefLang} lang={lang.hrefLang}>
                <Globe /> {lang.label}
              </a>
            </li>
          )}
        </ul>
      </div>
      <p className="wordmark" aria-hidden="true">
        <span>N</span>
        <span>E</span>
        <span className="x">X</span>
        <span>A</span>
      </p>
      <p className="footer-legal">{c.footer.rights}</p>
    </footer>
  );
}

export function Site({ c }: { c: Content }) {
  const wa = whatsappUrl(c.whatsappText);

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(c) }} />
      <a className="skip" href="#conteudo">
        {c.nav.skip}
      </a>

      <SiteHeader c={c} />

      <div className="thread" aria-hidden="true">
        <i className="thread-fill" />
      </div>
      <p className="thread-label" aria-hidden="true" data-deploy={c.footer.deploy} data-live={c.footer.live}>
        <i />
        <span>{c.footer.deploy} 0%</span>
      </p>

      <main id="conteudo">
        {/* 1. Hero */}
        <section className="hero">
          <span className="thread-node is-lit" aria-hidden="true" />
          <p className="ds-status hero-status">
            <i />
            {c.hero.status}
          </p>
          <h1 className="hero-title">
            <span>{c.hero.title[0]}</span>
            <span>{c.hero.title[1]}</span>
            <span>
              {c.hero.title[2]} <em className="ds-key">{c.hero.keyword}</em>
            </span>
          </h1>
          <ParticleTitle />
          <div className="hero-copy">
            <p className="lead">{c.hero.lead}</p>
            <div className="hero-ctas">
              <a className="ds-button" href={wa} {...external}>
                {c.hero.ctaPrimary} <span aria-hidden="true">→</span>
              </a>
              <a className="ds-button-ghost" href="#projetos">
                {c.hero.ctaSecondary} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure className="hero-graph" role="img" aria-label={c.hero.diagram}>
            <svg className="hero-wire" viewBox="0 0 600 360" aria-hidden="true">
              <path pathLength={1} d="M230 75 C 300 75, 250 180, 300 180 C 350 180, 300 285, 370 285" />
            </svg>
            <div className="gnode gnode-from">
              <small>{c.hero.from.tag}</small>
              <b>{c.hero.from.title}</b>
              <i className="port" />
            </div>
            <div className="hero-node">
              <img src="/nexa-simbolo.svg" alt="" width={300} height={175} />
            </div>
            <div className="gnode gnode-to">
              <i className="port" />
              <small>{c.hero.to.tag}</small>
              <b>{c.hero.to.title}</b>
            </div>
          </figure>
        </section>

        {/* 2. Faixa */}
        <div className="ds-marquee">
          <p className="sr-only">{c.marquee.sr}</p>
          <div className="track" aria-hidden="true">
            {[...c.marquee.items, ...c.marquee.items].map((t, n) => (
              <span key={n} className={n >= c.marquee.items.length ? "dup" : undefined}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* 3. Serviços */}
        <Band id="servicos" light>
          <SectionHead {...c.services} />
          <div className="services-grid">
            {c.services.items.map((s, n) => (
              <details key={s.tag} className="ds-service svc" name="servicos" open={n === 0} data-reveal style={i(n % 3)}>
                <summary>
                  <h3 className="svc-title">
                    <small>{s.tag}</small>
                    {s.title}
                  </h3>
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{s.text}</p>
              </details>
            ))}
          </div>
          <p className="note">{c.services.support}</p>
        </Band>

        {/* 4. Projetos: trilho horizontal preso no desktop (motion.tsx liga com html.pin-on) */}
        <section id="projetos" className="sec projects">
          <span className="thread-node" aria-hidden="true" />
          <div className="projects-pin">
            <div className="projects-track">
              <header className="projects-intro" data-reveal>
                <p className="label">{c.projects.label}</p>
                <h2 className="h2">
                  {c.projects.title[0]} <strong>{c.projects.title[1]}</strong>
                </h2>
                <p className="lead">{c.projects.lead}</p>
                <p className="hint" aria-hidden="true">
                  {c.projects.hint} <span>→</span>
                </p>
              </header>
              {c.projects.items.map((p) => (
                <article key={p.slug} className="project">
                  <div className="project-shots" data-reveal>
                    <figure className="shot-desk">
                      <figcaption>{p.tag}</figcaption>
                      <img src={p.img} alt={p.alt} width={1440} height={900} loading="lazy" decoding="async" />
                    </figure>
                    <img className="shot-phone" src={p.imgMobile} alt="" width={390} height={844} loading="lazy" decoding="async" />
                  </div>
                  <div className="project-copy" data-reveal style={i(1)}>
                    <p className="label">{p.kind}</p>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <ul>
                      {p.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <a className="ds-button" href={p.url} {...external}>
                      {p.link} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Processo */}
        <Band id="processo" light className="process">
          <SectionHead {...c.process} />
          <div className="process-grid">
            <ol className="steps">
              {c.process.steps.map((s, n) => (
                <li key={s.n} data-reveal style={i(n)}>
                  <b className="n">{s.n}</b>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="ds-chat chat" data-reveal data-once>
              <small>{c.process.chat}</small>
              {c.process.messages.map((m, n) => (
                <p key={n} className={m.from === "client" ? "me" : undefined} style={i(n)}>
                  {m.who && <b>{m.who}</b>}
                  {m.text}
                </p>
              ))}
            </div>
          </div>
        </Band>

        {/* 6. Por que a Nexa */}
        <Band className="why dots">
          <SectionHead label={c.why.label} title={c.why.title} />
          <ul className="compare">
            <li className="compare-head" aria-hidden="true">
              <span>{c.why.old}</span>
              <span>{c.why.new}</span>
            </li>
            {c.why.rows.map((r, n) => (
              <li key={n} data-reveal style={i(0)}>
                <span className="old">
                  <span className="sr-only">{c.why.old}: </span>
                  <span>{r.old}</span>
                </span>
                <span className="new">
                  <span className="sr-only">{c.why.new}: </span>
                  {r.new}
                </span>
              </li>
            ))}
          </ul>
        </Band>

        {/* 7. Quem somos */}
        <Band id="quem-somos" light className="about">
          <div className="about-grid">
            <header className="about-head" data-reveal>
              <p className="label">{c.about.label}</p>
              <h2 className="h2">
                {c.about.title[0]} <strong>{c.about.title[1]}</strong>
              </h2>
              <p className="lead">{c.about.lead}</p>
            </header>
            <div className="people">
              {c.about.people.map((p, n) => (
                <div key={p.name} className="person">
                  {n === 1 && (
                    <div className="link" data-reveal data-once aria-hidden="true">
                      <i />
                      <small>{c.about.wire}</small>
                      <i />
                    </div>
                  )}
                  <article className="ds-partner" data-reveal style={i(n)}>
                    <figure>
                      <img src={p.img} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
                    </figure>
                    <div>
                      <small>{p.role}</small>
                      <h3>{p.name}</h3>
                      <p>{p.text}</p>
                      <ul className="partner-links">
                        {p.links.map((l) => (
                          <li key={l.href}>
                            <a href={l.href} {...external}>
                              {l.net} {l.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Band>

        {/* 8. Átrio, o atendente imobiliário (o Google pede que a home descreva o app e leve à política) */}
        <Band id="agente" light className="agent">
          <SectionHead label={c.agent.label} title={c.agent.title} lead={c.agent.text} />
          <a className="ds-button" href="https://atrio.wdias.tech/privacidade">
            {c.agent.link} <span aria-hidden="true">→</span>
          </a>
        </Band>

        {/* 9. Perguntas */}
        <Band className="faq">
          <div className="faq-grid">
            <SectionHead label={c.faq.label} title={c.faq.title} />
            <div className="faq-list">
              {c.faq.items.map((f, n) => (
                <details key={f.q} className="ds-service" name="faq" data-reveal style={i(n)}>
                  <summary>
                    {f.q}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Band>

        {/* 10. CTA */}
        <Band light className="cta">
          <h2 className="cta-title" data-reveal>
            {c.cta.title[0]} <strong>{c.cta.title[1]}</strong>
          </h2>
          <div className="cta-side" data-reveal style={i(1)}>
            <p className="lead">{c.cta.lead}</p>
            <a className="ds-button" href={wa} {...external}>
              {c.cta.button} <span aria-hidden="true">→</span>
            </a>
          </div>
        </Band>
      </main>

      <SiteFooter c={c} />

      <Motion />
    </div>
  );
}
