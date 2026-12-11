import type { ReactNode } from "react";
import { fontVars } from "@/lib/fonts";

// Raiz de cada idioma. Cada grupo de rotas tem o seu layout raiz para o <html lang> sair certo já no HTML do servidor.
// O script marca html.js antes da primeira pintura: as regras de entrada só escondem conteúdo quando há JavaScript.
export function Html({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
