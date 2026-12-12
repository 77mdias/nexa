# Nexa · Sistemas e App — design system

> Identidade e sistema de design do site-portfólio da Nexa · Sistemas e App, a empresa de William (negócios e vendas) e Jean
> (desenvolvimento). Nasce da mescla de dois estudos de engenharia reversa, **ohhmydesign.com** e **ghosttp.com.br**
> (repositório `77mdias/flowlyssxz`, PRs #4 e #5). Das referências vieram as **técnicas e o ritmo**. As cores e o letreiro
> vêm da **logo da Nexa**; conceito, fontes, textos e layout são **da Nexa**: nenhum logo, texto, imagem ou trecho de código das referências entra aqui.
>
> Arquivos: `tokens.json` (fonte da verdade) → `tokens.css`, `tailwind-theme.css`, `motion.ts`, `preview.html`
> (gerados por `ds_build.py` do flowlyssxz; não edite à mão). Abra o `preview.html` no navegador para ver tudo.

---

## 0. Ficha

| item | valor |
|---|---|
| Conceito | **o site é o canvas onde o seu negócio é ligado ao sistema certo**: nós com portas, fios e malha de pontos, como num editor de automação |
| Fontes | Archivo expandida 500–800 (títulos, eco do letreiro da logo) · Figtree 400–700 (texto) · JetBrains Mono 500/700 (voz de sistema). Todas Google Fonts, licença OFL |
| Paleta (da logo) | noite azulada `#0B0F17` · papel `#EEF1F5` · **ciano `#14A8FF`** (ação e conexão no escuro) · **azul `#1565E8`** (o X da logo; ação no claro) · sucesso `#4ED17F` |
| Raios | 4 (etiqueta) · 10 (botão) · 14 (nó) · 22 (moldura) · `14 14 14 3` (balão e aba) · 999 (pílula) |
| Motion em uma linha | um fio ciano se desenha na carga e atravessa a página com a rolagem; nós ganham contorno e portas que pipocam com mola; tudo entra subindo 28px em 700ms e sai subindo ao passar |
| Rolagem | nativa; uma única cena presa (projetos, 300vh) acima de 820px |
| Temas | faixas alternadas noite/papel (`[data-band="light"]` troca as variáveis) |
| Breakpoints | 820px (a virada) · 560px |
| Stack sugerida | Next.js 16 + Tailwind v4 + next/font + next/image, **sem biblioteca de animação** |

---

## 1. Conceito e marca

### A ideia em uma frase
Dois irmãos, duas pontas: William entende o negócio, Jean constrói o sistema. **A Nexa é a ligação entre as duas
pontas** (nexo, *nexus*). Por isso a página se comporta como o canvas de um editor de automação: cada bloco é um **nó**
com porta de entrada e de saída, e um **fio** liga o problema do cliente ao sistema que resolve. A metáfora vem do
trabalho real da empresa: integrações, bots de WhatsApp, automações e sistemas sob medida.

### Personalidade
- **Conectado**: nós com portas, um fio que atravessa a página e acende a cada seção.
- **Acessível**: fala "a gente", atende pelo WhatsApp, combina o preço na conversa. **Preço nunca aparece no site.**
- **Construtor**: voz de sistema em mono (`agenda.flow`, `deploy 100%`), capturas reais dos sistemas em produção.
- **Regional**: Presidente Prudente/SP no selo de status e no rodapé.

### O que a Nexa NÃO é
- Agência "premium" distante: nada de vídeo de abertura, loader decorativo ou texto vago.
- Startup genérica: nada de gradiente roxo→azul, blob com glow, vidro em tudo, ícone em cima de 3 cartões iguais.
- Ciano por todo lado: o ciano é raro, e é por isso que o olho vai até ele.

### Logo
![símbolo](assets/brand/nexa-simbolo.svg)

- **Nome:** **Nexa** (de *nexo*, ligação). Assinatura: `SISTEMAS E APP`.
- **Símbolo:** um "N" em fita dobrada, prata de um lado e azul do outro, cortado por uma órbita ciano. Redesenhado em
  vetor em 2026-12-11 sobre a arte de divulgação (que dizia NEXO e fica em `logo-arte-nexo-*.png` só como referência).
- **Letreiro:** `NEXA` em Archivo 800, largura 125%, "X" em azul `#1565E8`; assinatura em Figtree 600, tracking .35em. Nos
  SVGs, as letras já são curvas: não precisa instalar fonte.
- **Arquivos** (`assets/brand/`), cada um com a versão `-fundo-claro`:
  `nexa-logo.svg` (vertical), `nexa-logo-horizontal.svg` e `nexa-simbolo.svg`.
- **Qual usar:** prata só sobre a noite ou fundo escuro; `-fundo-claro` (tinta e azul) sobre branco e papel. Respiro mínimo =
  altura do "X"; nunca sobre o ciano.
- **Ainda não existe** versão de uma cor só (carimbo, bordado, gravação): os degradês não servem para isso.
- **No site**, o letreiro continua em HTML (componente `lockup`) ao lado do `nexa-simbolo.svg`.
- **Ícones e prévia de link** (`public/`): `favicon.ico` (16, 32 e 48px, com o "N" aproximado para ler bem pequeno),
  `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`, sobre a noite `#0B0F17`, e
  `preview-pt.jpg` / `preview-en.jpg` (1200×630). A prévia segue a arte de divulgação (globo, notebook e os seis cartões de
  serviço), por pedido do Jean; é a única peça com esse visual. Ao trocar a logo, refazer todos.
- **Ponte com o conceito:** a órbita do símbolo é o mesmo gesto do fio do site (uma curva que liga pontas).

### Voz e texto
| regra | exemplo |
|---|---|
| "A gente", informal, frases curtas | "A gente entende como sua empresa funciona e constrói o sistema em volta disso." |
| Título em duas batidas, a segunda marcada | "O que a gente / **constrói.**" · "Fala com quem / **constrói.**" |
| Rótulo de sistema em mono minúsculo | `whatsapp.node` · `agenda.flow` · `deploy 100%` · `nexa × sua-empresa` |
| Botão na voz do cliente | "Quero conversar no WhatsApp" · "Ver o sistema funcionando" |
| Proibido | "eleve", "revolucione", "solução completa", "sem complicação", "transforme seu negócio" |

---

## 2. Cor

| token | valor | papel |
|---|---|---|
| `bg` | `#0B0F17` | noite azulada: hero, projetos, processo, CTA |
| `text` | `#EEF1F5` | texto sobre a noite **e** fundo das faixas claras |
| `accent` | `#14A8FF` | **ciano da logo: ação (botão) ou conexão (fio, porta acesa) no escuro**. Só esses dois usos |
| `blue` | `#1565E8` | **azul do X da logo: ação e fio no papel** (texto branco 5,2:1; como texto sobre papel 4,6:1) |
| `surface` | `#141A24` | nó escuro |
| `text-soft` | `#A9B3C2` | parágrafo sobre a noite |
| `faint` | `#7D889A` | rótulo mono sobre a noite |
| `paper` / `paper-2` | `#EEF1F5` / `#DFE5EE` | faixa clara / nó claro, comparação |
| `ink` / `ink-muted` | `#0B0F17` / `#4E5A6B` | texto / parágrafo sobre papel |
| `success` | `#4ED17F` | "atendendo agora", "no ar" |
| `line` | `rgba(238,241,245,.12)` | borda de nó e divisória sobre a noite (no papel: `rgba(11,15,23,.14)`) |
| `wire` · `focus` · `cta-*` | ciano no escuro, azul no papel | trocam sozinhos em `[data-band="light"]` |

**Por que essa paleta:** as cores vêm da logo (ciano da órbita, azul do "X", fundo azul-noite da arte). As duas
referências ensinam a regra de uso: uma cor de ação rara, ~1% da área, e por isso o olho vai direto ao botão. Os neutros
são levemente azulados para conversar com a logo, sem cair no cinza puro de template. O que a Nexa **não** leva da arte
de divulgação: o globo com pontos brilhando, as linhas de luz e os ícones em caixas de vidro, que é o visual "tech
genérico" que qualquer marca usa.

**Contraste (calculado, WCAG 2.1):**

| par | razão | veredito |
|---|---|---|
| papel sobre noite | 16,9:1 | AAA |
| noite sobre ciano (texto do botão, marquee) | 7,4:1 | AAA |
| ciano sobre noite (fio, porta, link ativo) | 7,4:1 | AAA |
| `text-soft` sobre noite | 9,05:1 | AAA |
| `faint` sobre noite | 5,35:1 | AA |
| `ink-muted` sobre papel / `paper-2` | 6,2:1 / 5,5:1 | AA |
| branco sobre azul (botão no papel) | 5,2:1 | AA |
| azul sobre papel (link, fio) | 4,6:1 | AA |
| azul sobre noite | 3,7:1 | só decorativo (no escuro, ação é ciano) |
| **ciano sobre papel** | **2,3:1** | **proibido**: no papel, botão e fio viram azul |
| `faint` sobre papel | 3,16:1 | só decorativo; no papel, rótulo usa `ink-muted` |

**Regras:** ciano só sobre a noite (ou como fundo sólido com texto noite); no papel quem age é o azul; nunca texto ciano no papel; nunca ciano como
fundo de seção inteira (a faixa do marquee é a única exceção, com 56px de altura).

---

## 3. Tipografia

Três vozes, cada uma com um papel (a ideia é do OhhMyDesign), e a voz "temática" só em palavras soltas (a regra é do
ghosttp, que faz isso com uma fonte de pixel; a Nexa faz com mono, a fonte de quem escreve código).

| família | papel | pesos |
|---|---|---|
| **Archivo** (largura 112–118%) | títulos, números | 500, 700, 800; o eixo `wdth` deixa a letra larga como o letreiro da logo |
| **Figtree** | texto, botões, links | 400, 500, 700 |
| **JetBrains Mono** | rótulos de nó, palavras-chave, status, etiquetas | 500, 700 |

**Escala:**

| token | CSS | entrelinha | tracking | peso | onde |
|---|---|---|---|---|---|
| `display` | `clamp(48px, 7.4vw, 132px)`, `font-stretch: 118%` | 1.05 | −0.03em | 800 | h1 do hero, três linhas em degraus |
| `h2` | `clamp(34px, 4.6vw, 72px)`, `font-stretch: 112%` | 0.98 | −0.025em | 700 | título de seção |
| `h3` | `clamp(24px, 2.4vw, 36px)` | 1.05 | −0.02em | 700 | serviço, sócio, projeto |
| `keyword` | `clamp(16px, 2.2vw, 34px)` mono | 1.2 | 0.06em | 700, caixa alta | "SOB MEDIDA" no hero |
| `lead` | `clamp(17px, 1.5vw, 21px)` | 1.5 | −0.01em | 500 | abertura de seção, até 52ch |
| `body` | `16px` | 1.6 | 0 | 400 | corpo, até 62ch |
| `button` | `15px` | 1 | 0 | 700 | botões |
| `label` | `12px` mono | 1.3 | 0.14em | 700, caixa alta | rótulo de seção |
| `tag` | `11px` mono | 1 | 0.1em | 500 | etiqueta de nó e de projeto |
| `signature` | `clamp(12px, 1.1vw, 15px)` Figtree | 1 | 0.35em | 600, caixa alta | `SISTEMAS E APP` e assinaturas curtas, como na logo |

**Regras:** títulos sempre com tracking negativo e entrelinha ≤ 1; contraste de escala grande (148px contra 16px); mono
nunca em parágrafo; carregar só os pesos da tabela (o OhhMyDesign baixava 7 famílias sem uso e pedia pesos sem arquivo,
o que gera negrito falso).

---

## 4. Layout

- **Sem `max-width` no contêiner.** Grade de 12 colunas de borda a borda, gutter `clamp(20px, 4vw, 72px)`, gap
  `clamp(12px, 1.6vw, 24px)`. Quem tem limite é o texto (`62ch`), não a página.
- **Assimetria de propósito:** composições 7/5, 8/4 e, nos serviços, 4/2 numa grade de 6. Nenhuma seção centraliza
  título + subtítulo + dois botões.
- **Ritmo vertical:** `clamp(88px, 11vw, 168px)` por seção; faixas alternadas noite/papel.
- **Fio condutor:** uma linha na margem esquerda (`clamp(10px, 2vw, 36px)`) que liga todas as seções. Abaixo de 820px some.
- **820px:** fio some, cena presa vira carrossel nativo, grades viram 1–2 colunas, nav vira logo + WhatsApp + menu.

### Mapa da página

| # | seção | faixa | conteúdo | momento-herói |
|---|---|---|---|---|
| — | nav | pílula de vidro | `nexa` · Serviços · Projetos · Processo · Quem somos · **WhatsApp** | — |
| 1 | Hero | noite + malha de pontos | selo "atendendo agora · Presidente Prudente/SP"; h1 "Do problema / à solução / em sistema." com a palavra-chave SOB MEDIDA; nó `seu-negocio` à esquerda e `sistema` à direita, ligados pelo nó Nexa; 2 botões | **o fio se desenha** e as portas pipocam |
| 2 | Faixa | ciano | sites → whatsapp · agenda.flow · dashboards · automação com IA · sob medida | marquee (ambiente) |
| 3 | Serviços | papel | 5 nós-acordeão em grade 4/2: sites e landing pages · sistemas de agendamento · dashboards · dados, automação e IA · sob medida; nota "suporte e manutenção mensal" | os nós entram em escada |
| 4 | Projetos | noite | capturas reais (CriptEnv, Central do Correspondente e outros) em molduras de nó | **trilho horizontal preso** (300vh) |
| 5 | Produtos | papel | AutoGiro e ateliesys: produtos com assinatura, cada um num nó grande 7/5 com captura e "teste grátis" | o contorno de seleção se desenha na captura |
| 6 | Processo | noite | conversa `nexa × sua-empresa`: 1. conversa (William) · 2. proposta e contrato · 3. prévias (Jean) · 4. entrega e suporte | **mensagens chegando** em escada |
| 7 | Quem somos | papel | cartões dos co-fundadores William (negócios) e Jean (desenvolvimento, assina como 77mdiasdev), ligados por um fio entre os dois | o fio entre os sócios se desenha |
| 8 | Por que a Nexa | noite | comparação "agência grande × Nexa" (quem constrói fala com você, preço do tamanho do bolso, WhatsApp e não ticket…) | riscar ↔ acender |
| 9 | Perguntas | papel | 5–6 perguntas em `<details>` ("Quanto custa?" → combinado no WhatsApp, fechado em contrato) | — |
| 10 | CTA + rodapé | noite | "Fala com quem / constrói." + botão; foto dos dois com máscara; `nexa` gigante; contato | letras do `nexa` sobem para o cursor; o fio chega e vira "no ar" |

A página é densa de propósito: cada seção explica de verdade o que é entregue (o Jean reprovou landings com muito
espaço vazio).

---

## 5. Forma e profundidade

- **Raios:** 4 (palavra-chave em caixa) · 10 (botão) · 14 (nó) · 22 (moldura de captura, cartão de sócio) ·
  `14 14 14 3` (balão do chat e aba de nó: o canto que "encosta" fica reto) · 999 (nav, status) · 50% (portas).
- **Sombras longas com spread negativo** (a luz vem de cima e a sombra cai longe): nó `0 24px 50px -30px rgba(0,0,0,.55)`,
  hover `0 30px 60px -26px rgba(0,0,0,.7)`, captura `0 34px 70px -40px rgba(11,15,23,.6)`.
- **Sombra colorida só no hover do botão:** ciano `0 14px 36px -10px rgba(20,168,255,.5)` na noite; sombra azul no papel.
- **Bordas:** nó `1px` em `line`; seleção `1.5px` em `wire`, a 7px do nó; porta `2px` em `wire`.
- **Malha de pontos** de 24px nas faixas escuras (`gradient.canvas`): é o canvas do editor.
- **Vidro** só na nav. Em nenhum outro lugar.

---

## 6. Imagem e ícones

- **Projetos e produtos:** capturas reais dos sistemas, dentro de uma moldura de nó (raio 22, sombra de captura) com o
  rótulo em mono (`autogiro.app`, `ateliesys`). Servidas por next/image (AVIF/WebP).
- **Co-fundadores:** fotos de William e Jean em `public/socios/` (`william.jpg` 680×906, `jean.jpg` 900×1200, recorte
  3:4, `object-position: 50% 15%`). Os fundos são diferentes (escritório × estúdio branco); no cartão branco isso
  funciona, mas na foto dupla do CTA convém usar os dois recortados lado a lado, não uma montagem. Nada de banco de imagens.
- **Fundo:** só a malha de pontos. Sem ilustração 3D, sem blobs.
- **Ícones:** traço 1.5px em `currentColor`, 16–20px, só onde informam (WhatsApp, e-mail, GitHub). Setas `→` como texto
  dentro de círculo com borda.

---

## 7. Componentes

Todos estão no `preview.html`, com o CSS gerado em `tokens.css` (classes `.ds-*`).

- **`button`:** ciano com texto noite na faixa escura; azul com texto branco na faixa clara (o tema troca sozinho). Hover:
  um círculo escondido atrás da seta cresce (`scale 0 → 14`, 600ms `inout`) e cobre o botão, que sobe 3px com sombra;
  a seta anda 4px. Foco: anel de 2px em `focus`, offset 3px. Altura mínima 44px.
- **`button-ghost`:** borda `line`, que acende em ciano no hover. Ação secundária.
- **`node`:** a peça básica do sistema. Cartão com rótulo mono, título, texto e **duas portas** (entrada à esquerda,
  saída à direita). Hover/foco: o contorno a 7px se desenha (`clip-path`), as portas pipocam com mola (70ms entre elas),
  o nó sobe 4px.
- **`service`:** nó-acordeão com `<details name="servicos">`: um aberto por vez, teclado e leitor de tela de graça. O
  "+" gira 45°; o painel cresce até a altura do texto (sem altura fixa).
- **`chat`:** painel papel com balões; os do cliente em tinta à direita, os da Nexa em branco com o nome do sócio em mono.
- **`partner`:** cartão branco com foto 3:4, cargo em mono (`CO-FUNDADOR · NEGÓCIOS`, `CO-FUNDADOR · FORWARD
  DEPLOYED ENGINEER · AI ENGINEER`), nome em display, uma frase e links de contato em azul.
- **`lockup`:** a logo em HTML (símbolo em vetor + `NEXA` + `SISTEMAS E APP`), só sobre a noite.
- **`status`:** pílula com ponto verde pulsando.
- **`key`:** palavra-chave em caixa invertida (papel sobre noite). No máximo uma por título.
- **`nav`:** pílula de vidro escuro; link atual com sublinhado ciano; "WhatsApp" é o único item preenchido.
- **`marquee`:** faixa ciano com texto noite em mono caixa alta.

**Hover sempre dentro de `@media (hover: hover)`** (o Tailwind v4 já faz isso com `hover:`), para o toque no celular não
deixar nada "preso".

---

## 8. Motion

### Direção
- **Conceito de motion:** *ligar*. Tudo que se move conta que uma ponta está sendo ligada à outra: o fio se desenha, a
  porta acende, a mensagem chega.
- **Personalidade:** conectado, direto, leve. **Não somos:** cinematográfico, lento, cheio de truque.
- **Intensidade:** alta só no hero e na cena presa de projetos; o resto é silencioso.
- **Interação-assinatura (uma só):** o **fio condutor**, que se desenha com a rolagem e acende o nó de cada seção.

### Tokens

| token | valor | uso |
|---|---|---|
| `dur-fast` | 150ms | cor de link, skip link |
| `dur-hover` | 200ms | levantar de botão e nó |
| `dur-port` | 300ms | porta pipoca |
| `dur-toggle` | 350ms | "+" gira |
| `dur-expand` | 450ms | acordeão abre, nav some/volta |
| `dur-draw` | 600ms | contorno se desenha, botão preenche |
| `dur-reveal` | 700ms | entrada e saída ao rolar |
| `dur-wire` | 1100ms | fio do hero |
| `ease-expo` | `cubic-bezier(.22,1,.36,1)` | blocos (a curva do ghosttp) |
| `ease-spring` | `cubic-bezier(.3,1.7,.5,1)` | peças pequenas (a mola das alças do OhhMyDesign) |
| `ease-inout` | `cubic-bezier(.65,0,.35,1)` | desenho e preenchimento |
| `stagger-item` / `port` / `chat` | 80 / 70 / 420ms | escadas |

Três curvas no projeto inteiro; linear só para o que acompanha a rolagem e o marquee, `ease-in-out` só para o ambiente.

### Catálogo (código de cada um em `tokens.json › animation`)

| # | animação | gatilho | técnica | de onde veio |
|---|---|---|---|---|
| 1 | **wire-draw**: o fio do hero se desenha | carga | SVG `pathLength=1` + `stroke-dashoffset` | manuscrito e loader do OhhMyDesign |
| 2 | **port-pop**: portas pipocam | fim do fio, hover, foco | `scale .3 → 1` com mola | alças do OhhMyDesign |
| 3 | **node-float**: o nó do hero flutua 14px | ambiente, 6s | CSS | fantasma do ghosttp |
| 4 | **node-halo**: halo ciano respira | ambiente, 5s | CSS | halo do ghosttp |
| 5 | **marquee** | ambiente, 30s | conteúdo duplicado até −50%, `aria-hidden` + `sr-only` | ghosttp |
| 6 | **reveal** com saída | rolagem | um IntersectionObserver; `data-reveal=in/out` | ghosttp (valores) + OhhMyDesign (um IO só, escada) + Jean (saída) |
| 7 | **thread**: o fio condutor | rolagem (scrub) | SVG + rAF só durante a rolagem | régua "SHIPPED" do OhhMyDesign, trocada por fio |
| 8 | **select-outline**: contorno do nó | hover, foco | `clip-path: inset()` | cartão-camada do OhhMyDesign |
| 9 | **button-fill** | hover | círculo `scale(0 → 14)` + levantar | OhhMyDesign (tinta) + ghosttp (levantar + sombra) |
| 10 | **nav**: some/volta, scrollspy, texto que rola | rolagem, hover | CSS + IO | OhhMyDesign |
| 11 | **service-accordion** | clique | `<details name>` + `::details-content` | ghosttp, sem JS e sem altura fixa |
| 12 | **projects-pin**: trilho horizontal | rolagem | `position: sticky` + rAF | serviços do OhhMyDesign; carrossel do ghosttp no mobile |
| 13 | **chat-steps**: mensagens chegando | rolagem, uma vez | CSS + IO | processo do OhhMyDesign, agora no WhatsApp |
| 14 | **compare**: riscar ↔ acender | hover, foco | CSS puro | OhhMyDesign (lá era JS) |
| 15 | **wordmark-letters** | cursor | JS + rAF, só `pointer: fine` | rodapé do OhhMyDesign |
| 16 | **status-pulse** | ambiente, 2,4s | CSS | OhhMyDesign |
| 17 | **particle-title**: o título do hero vira ~10 mil pontos que o mouse empurra | carga + cursor | canvas 2D, mola `a = (alvo − pos)·0.02`, `v = (v + a)·0.86`, raio 96px; o `<h1>` real fica transparente por cima | título de partículas do OhhMyDesign (pedido do Jean em 2026-12-11), corrigido: texto acessível, laço para quando assenta, só com mouse, ≥ 681px e sem reduced motion |
| 18 | **hero-logo**: o "N" se dobra em fita, a órbita fecha e o símbolo gira de leve em 3D | carga, depois ambiente (6s) | dois WebM transparentes (intro + loop, ~500 KB) sobre o SVG; receita em `logo-animado/` | próprio, pedido do Jean em 2026-12-11. Para fora da tela; com reduced motion, economia de dados ou sem vídeo transparente (Safari), fica o SVG |

**Ficou de fora de propósito:** o cursor
desenhado com `cursor: none` (atrapalha quem usa zoom e alto contraste), os bichos e o som (brincadeira demais para o
público de dono de empresa), o baralho de cartas e o CTA pela hora do dia.

### Coreografia
- **Carga (0–1,6s):** nada trava, sem loader. Fontes prontas → o fio do hero se desenha (200ms → 1300ms) → as portas
  pipocam (1300ms + 70ms cada) → o nó começa a flutuar. O h1 já está lá desde o primeiro quadro.
- **Rolagem:** cada seção entra com o reveal (título → texto → nós, escada de 80ms) e sai subindo quando passa por cima. O
  fio condutor acompanha e acende o nó da seção. Projetos prende por 300vh.
- **Em repouso:** só o CSS ambiente (float, halo, marquee, status) roda; **zero `requestAnimationFrame`** sem rolagem ou
  cursor.

### Mobile (< 820px)
Fio condutor desligado; cena presa vira carrossel com `scroll-snap`; letras do rodapé desligadas (`pointer: coarse`);
hero em coluna (nó acima do título).

### Reduced motion
Tudo que é ambiente para (float, halo, marquee vira lista que quebra linha, status sem pulso); o fio do hero aparece já
desenhado; o reveal vira só opacidade, sem deslocamento e sem saída; a cena presa vira layout normal; o fio condutor fica
inteiro e estático; letras do rodapé desligadas; `scroll-behavior` volta para `auto`. As duas referências tinham
falhas aqui (o ghosttp deixava o mascote e o marquee rodando); a Nexa corrige.

### Orçamento
JS próprio de animação ≤ 15 KB; nenhuma biblioteca de animação; LCP < 2,5s em 4G; 60fps num notebook médio; só
`transform`, `opacity`, `clip-path` e `stroke-dashoffset` animados.

---

## 9. Stack

| ferramenta | papel | por quê |
|---|---|---|
| Next.js 16 (App Router, SSG) | site estático; rotas PT e depois EN | padrão do Jean; o ghosttp usa o mesmo |
| Tailwind CSS v4 | utilitários + `@theme` do `tailwind-theme.css` | os tokens viram classes (`bg-accent`, `font-display`) |
| next/font | as 3 fontes auto-hospedadas, fallback métrico | sem pulo de layout |
| next/image | capturas em AVIF/WebP com `srcset` | as capturas são o maior peso da página |
| Sem GSAP, Lenis, Framer Motion | — | as duas referências provam que CSS + IntersectionObserver + rAF bastam |
| Cloudflare Pages/Workers | hospedagem | a confirmar |

Ao iniciar: conferir as versões atuais no npm e usar as cores pelos tokens (`bg-accent`), nunca hex solto no JSX (o
ghosttp escrevia `bg-[#0B0B12]` e perdia o tema).

---

## 10. Acessibilidade e performance (Definition of Done visual)

- `lang="pt-BR"`, skip link, marcos `header/nav/main/footer`, um h1 **em texto real**.
- Anel de foco visível em tudo, na cor do tema (ciano na noite, azul no papel).
- Acordeões com `<details>`/`<summary>` (teclado e leitor de tela nativos).
- Marquee com `aria-hidden` no trilho e a lista em `sr-only`.
- Contraste da seção 2 respeitado; nada de ciano no papel.
- Alvos de toque ≥ 44px; hover só com `(hover: hover)`.
- Reduced motion completo (seção 8).
- Capturas com `alt` descritivo; fotos decorativas com `alt=""`.
- Laços de rAF só quando há rolagem ou cursor; a cena presa só calcula com a seção na tela.
- Só os pesos de fonte usados; nenhuma biblioteca carregada sem uso.

---

## 11. Ordem de construção

1. **Iniciar o projeto** (Next.js + Tailwind v4) e importar `tokens.css` e `tailwind-theme.css`.
2. **Página parada bonita:** faixas, tipografia, grade assimétrica, nós e capturas, **sem nenhuma animação**. Se não
   estiver bonita parada, motion não salva.
3. **Componentes** (`button`, `node`, `service`, `chat`, `partner`, `nav`) com estados de hover e foco.
4. **Entradas:** reveal com saída (um IntersectionObserver para tudo) e a escada `--i`.
5. **Hero:** fio + portas + nó flutuando.
6. **Cena presa** de projetos (sticky + rAF) e o **fio condutor**.
7. **Detalhes:** nav que some, letras do rodapé, comparação.
8. **Conferir:** reduced motion, 390px, teclado, Lighthouse; gravar e comparar o ritmo com as referências.

---

## 12. De onde veio cada coisa

| da referência | o que a Nexa levou (ofício) | o que trocou (identidade) |
|---|---|---|
| ghosttp | faixas alternadas escuro/claro; uma cor de ação rara; fonte temática só em palavras soltas; um reveal para tudo (700ms, 28px, easeOutQuint); mascote vivo só no hero; levantar + sombra da marca no hover; serviços em grade 4/2 que abrem um por vez; marquee acessível; skip link e foco global; Next + Tailwind v4 | ciano/roxo → ciano/azul da logo da Nexa; Silkscreen → JetBrains Mono; fantasma → nó com portas |
| OhhMyDesign | "o site é a ferramenta do ofício"; gramática de seleção (contorno + alças com mola); três vozes tipográficas; processo contado como chat; cena presa com sticky + rAF; manuscrito com `pathLength=1`; botão com círculo que preenche; letras do rodapé; reduced motion caprichado | Figma → editor de automação; alças → portas; chat genérico → WhatsApp; régua de progresso → fio condutor; céu e laranja → noite, papel, ciano e azul |

**Corrigido das duas:** h1 em canvas (agora texto), cursor escondido (agora o do sistema), acordeão com `max-height`
fixo (agora `<details>` sem altura fixa), texto escuro sobre gradiente no marquee (agora ciano sólido, 7,4:1), reduced
motion incompleto (agora completo), laços de rAF eternos (agora só com rolagem ou cursor), fontes e bibliotecas sem uso.

---

## 13. Decisões

**Fechadas (2026-12-11):**
- Nome: **Nexa** · Sistemas e App (o repositório `nexa` já está certo).
- Jean aparece como **Forward Deployed Engineer · AI Engineer** no cartão de co-fundador, com links para o Instagram
  @77mdiasdev e o WhatsApp profissional, e como **77mdiasdev** no chat do processo.
- Fotos dos co-fundadores em `public/socios/` (do William, a versão de terno azul-marinho, que combina com a do Jean).

- Stack: Next.js 16 no **Cloudflare Workers pelo vinext**, no molde do AutoGiro; domínio **nexa.wdias.tech**.
- Idiomas: **português em `/`**, inglês em `/en`, com um globo no nav para trocar.
- Projetos no site: **AutoGiro** e **Central do Correspondente** (capturas tiradas dos sistemas no ar). Por isso a
  seção "Produtos" saiu: os dois projetos ficam na cena presa de projetos.
- Imagens já reduzidas em `public/` e servidas com `<img>` (sem `next/image` e sem Cloudflare Images): são poucas, e
  assim o Worker não precisa de binding nenhum.

**Em aberto:**
1. Logo de uma cor só, para carimbo, bordado e gravação.
2. Textos finais revisados por William e Jean.

---

## Por trás do código

- **Adaptar não é copiar:** de cada referência separamos técnica e ritmo (o ofício, que fica) de conceito e superfície
  (a identidade, que muda). É por isso que o fantasma do ghosttp e as alças do Figma viraram a mesma coisa na Nexa: um
  nó com portas, que diz o que a empresa faz.
- **Variável CSS calculada no `:root` não acompanha o tema.** Um `--border-focus: 2px solid var(--color-focus)` declarado
  no `:root` guarda o ciano mesmo dentro da faixa clara. Por isso os componentes usam `var(--color-wire)` direto. Vale
  estudar como o `var()` é resolvido na herança.
- **`<details name="grupo">`** faz um acordeão exclusivo sem JavaScript; `::details-content` + `interpolate-size:
  allow-keywords` animam até `height: auto`. Onde o navegador não suporta, abre sem animação e continua funcionando
  (melhoria progressiva).
- **Um IntersectionObserver para todos os elementos** (como o OhhMyDesign) em vez de um por elemento (como o ghosttp):
  mesmo efeito, menos objetos. A saída ao rolar vem de olhar `boundingClientRect.top < 0` no callback.
- **`pathLength="1"`** torna qualquer traço SVG animável de 0 a 1 sem medir o comprimento: é a base do fio do hero e do
  fio condutor.
- **Mola sem biblioteca:** `cubic-bezier(.3,1.7,.5,1)` passa do ponto e volta. Use só em peças pequenas; em blocos grandes
  fica espalhafatoso. Compare as três curvas do projeto no [cubic-bezier.com](https://cubic-bezier.com).
- **Ciano no papel dá 2,3:1:** cor de acento clara funciona como fundo de botão no escuro e quase nunca como texto no
  claro. Por isso a Nexa usa duas cores da logo com papéis diferentes: ciano no escuro, azul no claro. Teste o contraste
  antes de decidir onde a cor entra.
- **Recorte de logo pelo brilho:** sobre fundo escuro, a opacidade de cada pixel pode ser estimada pela diferença de
  brilho para o fundo (a mesma ideia do `mix-blend-mode: screen` do ghosttp, ao contrário). Funciona para logo clara em
  fundo escuro; sombras internas viram transparência. Logo de verdade é vetor.
