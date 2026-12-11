# Nexa · Sistemas e App

Site-portfólio da Nexa, empresa de William (negócios e vendas) e Jean (desenvolvimento, 77mdiasdev).
Produção: **https://nexa.wdias.tech** (Cloudflare Workers). Português em `/`, inglês em `/en`.

## Rodar

Tudo em Docker, com hot reload:

```bash
pnpm docker:up        # http://localhost:3003 (e http://<ip-da-máquina>:3003 no celular)
pnpm docker:down
```

Checagens (as mesmas do CI): `pnpm typecheck`, `pnpm test`, `pnpm build`. Para testar o Worker de produção
localmente: `pnpm build && pnpm preview`.

## Como é feito

- **Next.js 16 no Cloudflare Workers pelo [vinext](https://vinext.dev)** (Next sobre Vite), no mesmo molde do AutoGiro.
  O Worker está em `cloudflare.config.ts` (nome `nexa`, domínio `nexa.wdias.tech`) e a entrada em `worker/index.ts`.
  Não há banco nem segredos.
- **Idiomas:** `src/content/pt.ts` e `src/content/en.ts`, com o mesmo formato (o tipo `Content` obriga). Cada idioma
  tem o seu layout raiz (`src/app/(pt)` e `src/app/(en)/en`), para o `<html lang>` sair certo do servidor. O globo no
  nav troca de idioma.
- **Página:** `src/components/site.tsx` (servidor). O único JavaScript é `src/components/motion.tsx`: entradas e
  saídas na rolagem, fio condutor, nav que some, trilho horizontal dos projetos e letras do rodapé. Sem JavaScript, a
  página fica inteira e parada.
- **Design:** [`docs/design/DESIGN.md`](docs/design/DESIGN.md). `src/app/globals.css` importa o `tokens.css` e o
  `tailwind-theme.css` gerados de `docs/design/tokens.json`. Para regenerar depois de mudar o tokens.json:

  ```bash
  python3 ../flowlyssxz/skills/flowlyssxz/scripts/ds_build.py docs/design/tokens.json
  ```

- **Imagens:** já reduzidas em `public/` (fotos dos co-fundadores em `public/socios/`, capturas em `public/projetos/`).

## Deploy

Push na `main` → CI (`.github/workflows/ci.yml`: tipos, testes, build) → `pnpm run deploy` (`vinext-cloudflare deploy`).

Uma vez, antes do primeiro merge na `main`:

1. GitHub → Settings → Environments → `production`: secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit e Workers
   Routes/Custom Domains) e `CLOUDFLARE_ACCOUNT_ID`, os mesmos tipos de token do AutoGiro.
2. O domínio `nexa.wdias.tech` é criado pelo próprio deploy (a zona `wdias.tech` está na Cloudflare). Se já existir um
   registro DNS `nexa`, apague antes.
