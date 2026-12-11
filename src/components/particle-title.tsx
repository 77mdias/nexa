"use client";

import { useEffect, useRef } from "react";

// Título de partículas do hero (técnica do ohhmydesign, DESIGN.md §8): o texto do <h1> é desenhado num canvas fora da
// tela, cada pixel aceso (a cada STEP px) vira um quadradinho que vai até o seu lugar por mola, e o cursor empurra os
// que estão a menos de RADIUS px. O <h1> continua no HTML como texto (só fica transparente), para leitor de tela e
// Google. Só com mouse, tela ≥ 681px e sem reduced motion; senão, o título normal.
const STEP = 3;
const SIZE = 2.3;
const RADIUS = 96;
const PUSH = 4.5;
const SPRING = 0.02;
const DAMP = 0.86;
const PAD = 90; // folga em volta do título para as partículas empurradas não sumirem na borda
const COLORS = ["#EEF1F5", "#14A8FF", "#1565E8"];
const WEIGHTS = [0.74, 0.16, 0.1]; // proporção de cada cor

export function ParticleTitle() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const title = hero?.querySelector<HTMLElement>(".hero-title");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !title || !ctx) return;

    const root = document.documentElement;
    const query = matchMedia("(pointer: fine) and (min-width: 681px) and (prefers-reduced-motion: no-preference)");
    let xs = new Float32Array(0), ys = xs, vx = xs, vy = xs, tx = xs, ty = xs;
    let groups: number[] = []; // índice onde começa cada cor (as partículas ficam ordenadas por cor)
    let dpr = 1, raf = 0, visible = true, on = false, alive = true;
    let mx = -1e4, my = -1e4;

    const frame = () => {
      raf = 0;
      let moving = false;
      const n = xs.length;
      for (let i = 0; i < n; i++) {
        let ax = (tx[i] - xs[i]) * SPRING;
        let ay = (ty[i] - ys[i]) * SPRING;
        const dx = xs[i] - mx, dy = ys[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < RADIUS * RADIUS) {
          const d = Math.sqrt(d2) || 1, f = ((RADIUS - d) / RADIUS) * PUSH;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
        vx[i] = (vx[i] + ax) * DAMP;
        vy[i] = (vy[i] + ay) * DAMP;
        xs[i] += vx[i];
        ys[i] += vy[i];
        if (!moving && (vx[i] > 0.02 || vx[i] < -0.02 || vy[i] > 0.02 || vy[i] < -0.02)) moving = true;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let g = 0; g < COLORS.length; g++) {
        ctx.fillStyle = COLORS[g];
        for (let i = groups[g], end = groups[g + 1]; i < end; i++) ctx.fillRect(xs[i], ys[i], SIZE, SIZE);
      }
      // Assentou: o laço para (zero rAF em repouso). O próximo movimento do mouse acorda.
      if (moving && visible) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (on && visible && !raf) raf = requestAnimationFrame(frame);
    };

    const build = () => {
      on = query.matches;
      root.classList.toggle("particles-on", on);
      cancelAnimationFrame(raf);
      raf = 0;
      if (!on) return;

      const heroBox = hero.getBoundingClientRect();
      const box = title.getBoundingClientRect();
      const left = box.left - PAD, top = box.top - PAD;
      const w = Math.ceil(box.width + PAD * 2), h = Math.ceil(box.height + PAD * 2);
      Object.assign(canvas.style, { left: `${left - heroBox.left}px`, top: `${top - heroBox.top}px`, width: `${w}px`, height: `${h}px` });
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;

      // Escreve as linhas do título (sem a palavra-chave em caixa) num canvas fora da tela, no lugar exato do texto.
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      for (const line of title.querySelectorAll<HTMLElement>(":scope > span")) {
        const node = line.firstChild;
        if (!node || node.nodeType !== Node.TEXT_NODE) continue;
        const text = (node.textContent ?? "").trimEnd();
        const range = document.createRange();
        range.setStart(node, 0);
        range.setEnd(node, text.length);
        const r = range.getBoundingClientRect();
        const cs = getComputedStyle(line);
        o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        if ("fontStretch" in o) o.fontStretch = "semi-expanded";
        const m = o.measureText(text);
        o.save();
        // Canvas não aceita font-stretch 118%: a escala horizontal acerta a largura com a do texto real.
        o.translate(r.left - left, r.top - top + m.fontBoundingBoxAscent);
        o.scale(r.width / m.width, 1);
        o.fillText(text, 0, 0);
        o.restore();
      }

      const data = o.getImageData(0, 0, w, h).data;
      const buckets: number[][] = COLORS.map(() => []);
      for (let y = 0; y < h; y += STEP) {
        for (let x = 0; x < w; x += STEP) {
          if (data[(y * w + x) * 4 + 3] < 128) continue;
          const roll = Math.random();
          const g = roll < WEIGHTS[0] ? 0 : roll < WEIGHTS[0] + WEIGHTS[1] ? 1 : 2;
          buckets[g].push(x, y);
        }
      }
      const n = buckets.reduce((s, b) => s + b.length / 2, 0);
      xs = new Float32Array(n); ys = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
      tx = new Float32Array(n); ty = new Float32Array(n);
      groups = [0];
      let k = 0;
      for (const b of buckets) {
        for (let j = 0; j < b.length; j += 2, k++) {
          tx[k] = b[j];
          ty[k] = b[j + 1];
          xs[k] = Math.random() * w; // nascem espalhadas e convergem para o título
          ys[k] = Math.random() * h;
        }
        groups.push(k);
      }
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (!on || e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const near = x > -RADIUS && y > -RADIUS && x < r.width + RADIUS && y < r.height + RADIUS;
      if (!near && mx === -1e4) return;
      mx = near ? x : -1e4;
      my = near ? y : -1e4;
      wake();
    };
    const onLeave = () => {
      mx = my = -1e4;
      wake();
    };
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 200);
    };
    // Fora da tela, nada roda.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });

    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("resize", onResize);
    query.addEventListener("change", build);
    io.observe(hero);
    document.fonts.ready.then(() => alive && build()); // amostrar antes da fonte chegar daria a letra errada

    return () => {
      alive = false;
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", onResize);
      query.removeEventListener("change", build);
      io.disconnect();
      clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      root.classList.remove("particles-on");
    };
  }, []);

  return <canvas ref={ref} className="hero-particles" aria-hidden="true" />;
}
