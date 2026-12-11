"use client";

import { useEffect } from "react";
import { pinProgress, scrollProgress } from "@/lib/progress";

// Todo o JavaScript de motion da página (DESIGN.md §8). Sem biblioteca: IntersectionObserver para entradas, rAF só
// durante a rolagem ou o movimento do cursor. Sem JS, a página fica inteira e parada (as regras dependem de html.js).
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    // Reveal com saída: entra ao aparecer, sai subindo quando passa por cima, entra de novo ao voltar.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) el.dataset.reveal = "in";
          else if (el.hasAttribute("data-once")) continue;
          else el.dataset.reveal = e.boundingClientRect.top < 0 ? "out" : "";
        }
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    // Scrollspy do nav e nós do fio condutor que acendem.
    const links = new Map(
      [...document.querySelectorAll<HTMLAnchorElement>("[data-spy]")].map((a) => [a.dataset.spy!, a]),
    );
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          links.forEach((a, id) => (id === e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    const lit = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-lit")),
      { rootMargin: "0px 0px -45% 0px" },
    );
    document.querySelectorAll(".thread-node").forEach((n) => lit.observe(n));

    // Rolagem: fio condutor, rótulo "deploy", nav que some e trilho horizontal dos projetos.
    const nav = document.querySelector<HTMLElement>(".nav-wrap");
    const fill = document.querySelector<HTMLElement>(".thread-fill");
    const label = document.querySelector<HTMLElement>(".thread-label");
    const labelText = label?.querySelector<HTMLElement>("span");
    const story = document.querySelector<HTMLElement>(".projects");
    const track = story?.querySelector<HTMLElement>(".projects-track");
    const pinQuery = matchMedia("(min-width: 821px) and (prefers-reduced-motion: no-preference)");
    let overflow = 0;
    let lastY = scrollY;
    let raf = 0;

    const frame = () => {
      raf = 0;
      const y = scrollY;
      const p = scrollProgress(y, root.scrollHeight - innerHeight);
      if (fill) fill.style.transform = `scaleY(${p})`;
      if (label && labelText) {
        const live = p > 0.995;
        label.classList.toggle("is-live", live);
        labelText.textContent = live ? label.dataset.live! : `${label.dataset.deploy} ${Math.round(p * 100)}%`;
      }
      nav?.classList.toggle("is-hidden", y > 240 && y > lastY);
      lastY = y;
      if (story && track && root.classList.contains("pin-on")) {
        const r = story.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          track.style.transform = `translate3d(${-pinProgress(r.top, story.offsetHeight, innerHeight) * overflow}px, 0, 0)`;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    // A altura da seção presa = uma tela + o quanto o trilho passa da largura: 1px rolado = 1px andado.
    const layout = () => {
      const on = Boolean(story && track && pinQuery.matches);
      root.classList.toggle("pin-on", on);
      if (story && track) {
        overflow = on ? Math.max(0, track.scrollWidth - innerWidth) : 0;
        story.style.height = on ? `${innerHeight + overflow}px` : "";
        if (!on) track.style.transform = "";
      }
      frame();
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", layout);
    pinQuery.addEventListener("change", layout);
    layout();
    document.fonts?.ready.then(layout); // a largura do trilho muda quando as fontes chegam

    // Rodapé: letras do "NEXA" sobem na direção do cursor. Só com mouse e sem reduced motion.
    const footer = document.querySelector<HTMLElement>(".footer");
    const letters = [...document.querySelectorAll<HTMLElement>(".wordmark span")];
    let letterRaf = 0;
    let pointerX = 0;
    let inside = false;
    const ys = letters.map(() => 0);
    const tick = () => {
      let moving = false;
      letters.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const target = inside ? -48 * Math.max(0, 1 - Math.abs(pointerX - (r.left + r.width / 2)) / 260) : 0;
        ys[i] += (target - ys[i]) * 0.18;
        if (Math.abs(target - ys[i]) > 0.1) moving = true;
        s.style.transform = `translateY(${ys[i].toFixed(2)}px)`;
      });
      letterRaf = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!letterRaf) letterRaf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (reduce.matches || e.pointerType !== "mouse") return;
      pointerX = e.clientX;
      inside = true;
      wake();
    };
    const onLeave = () => {
      inside = false;
      wake();
    };
    footer?.addEventListener("pointermove", onMove);
    footer?.addEventListener("pointerleave", onLeave);

    return () => {
      reveal.disconnect();
      spy.disconnect();
      lit.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", layout);
      pinQuery.removeEventListener("change", layout);
      footer?.removeEventListener("pointermove", onMove);
      footer?.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(letterRaf);
    };
  }, []);

  return null;
}
