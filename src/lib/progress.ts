// Contas de rolagem usadas pelo motion.tsx (fio condutor e cena presa de projetos).

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Fração da página já rolada (0 no topo, 1 no fim). Página que não rola conta como fim. */
export function scrollProgress(scrollY: number, maxScroll: number) {
  return maxScroll > 0 ? clamp01(scrollY / maxScroll) : 1;
}

/** Progresso de uma seção presa com position: sticky: 0 quando o topo dela encosta no topo da tela, 1 quando ela vai soltar. */
export function pinProgress(top: number, height: number, viewport: number) {
  const run = height - viewport;
  return run > 0 ? clamp01(-top / run) : 0;
}
