// Nexo — gerado por ds_build.py. Segundos, prontos para GSAP/Motion.
export const dur = {
  "fast": 0.15,
  "hover": 0.2,
  "port": 0.3,
  "toggle": 0.35,
  "expand": 0.45,
  "draw": 0.6,
  "reveal": 0.7,
  "wire": 1.1
} as const

export const ease = {
  "expo": "expo.out",
  "spring": "back.out(3)",
  "inout": "power3.inOut"
} as const   // nomes GSAP

export const easeCss = {
  "expo": "cubic-bezier(0.22, 1, 0.36, 1)",
  "spring": "cubic-bezier(0.3, 1.7, 0.5, 1)",
  "inout": "cubic-bezier(0.65, 0, 0.35, 1)"
} as const

export const stagger = {
  "item": 0.08,
  "port": 0.07,
  "chat": 0.42
} as const

export const scroll = {
  "smooth": false,
  "native": "html { scroll-behavior: smooth } só para âncoras, desligado em reduced motion",
  "pin": "uma cena presa (projetos, 300vh, sticky + rAF), só acima de 820px"
} as const
