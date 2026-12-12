"use client";

import { useEffect, useRef } from "react";

// Símbolo animado do hero (DESIGN.md §8, feito no Blender + HyperFrames): a intro monta o "N" e fecha a órbita, depois
// o loop gira de leve. O SVG oficial é a base: fica no lugar com reduced motion, economia de dados, sem JS ou quando o
// navegador não mostra vídeo com transparência (Safari). O loop começa e termina na pose do SVG, então a troca não aparece.
const LATE = 1400; // ms desde a abertura da página; depois disso o SVG já apareceu (site.css) e a intro é pulada

// O Safari toca VP9, mas pinta de preto o que é transparente: só o pixel do canto diz a verdade.
function isTransparent(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  ctx.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data[3] === 0;
}

export function HeroLogo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    const [intro, loop] = node?.querySelectorAll("video") ?? [];
    if (!node || !intro || !loop) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    const still = () => {
      node.dataset.logo = "still";
      intro.pause();
      loop.pause();
    };
    if (reduce.matches || connection?.saveData) return still();

    const events = new AbortController();
    const { signal } = events;
    let visible = true;
    const play = (video: HTMLVideoElement, state: "intro" | "loop") => {
      if (reduce.matches) return;
      video.play().then(() => {
        if (!signal.aborted && !reduce.matches) node.dataset.logo = state;
      }, still); // autoplay recusado (ex.: modo de pouca energia): fica o SVG
    };
    const startLoop = () => {
      if (loop.readyState >= 2) return void (visible && play(loop, "loop"));
      node.dataset.logo = "still"; // o SVG segura a mesma pose até o loop carregar
      loop.addEventListener("loadeddata", () => visible && play(loop, "loop"), { once: true, signal });
    };

    intro.addEventListener(
      "loadeddata",
      () => {
        if (!isTransparent(intro)) return still();
        loop.src = "/logo/nexa-loop.webm";
        if (performance.now() > LATE) startLoop();
        else play(intro, "intro");
      },
      { once: true, signal },
    );
    intro.addEventListener("ended", startLoop, { signal });
    intro.addEventListener("error", still, { signal });
    loop.addEventListener("error", still, { signal });
    reduce.addEventListener("change", () => (reduce.matches ? still() : startLoop()), { signal });

    // Fora da tela, o loop para.
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) loop.pause();
      else if (node.dataset.logo === "loop" || (intro.ended && loop.readyState >= 2)) play(loop, "loop");
    });
    watch.observe(node);

    intro.muted = loop.muted = true; // o React não escreve o atributo, e sem ele o autoplay é recusado
    intro.src = "/logo/nexa-intro.webm";

    return () => {
      events.abort();
      watch.disconnect();
      intro.pause();
      loop.pause();
    };
  }, []);

  return (
    <div className="hero-node" ref={ref}>
      <img src="/nexa-simbolo.svg" alt="" width={300} height={175} />
      <video className="hero-logo-intro" width={720} height={480} muted playsInline preload="auto" />
      <video className="hero-logo-loop" width={720} height={480} muted loop playsInline preload="auto" />
    </div>
  );
}
