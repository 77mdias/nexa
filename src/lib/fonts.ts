import { Archivo, Figtree, JetBrains_Mono } from "next/font/google";

// As três vozes do DESIGN.md §3. Archivo é variável: o eixo wdth dá o título largo que ecoa o letreiro da logo.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-jetbrains", display: "swap" });

export const fontVars = `${archivo.variable} ${figtree.variable} ${mono.variable}`;
