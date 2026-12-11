# Nexa · Sistemas e App

Site-portfólio da Nexa, empresa de William (negócios e vendas) e Jean (desenvolvimento).

## Estado

- Design system: [`docs/design/DESIGN.md`](docs/design/DESIGN.md). Para ver tudo no navegador, abra
  `docs/design/preview.html`.
- Código do site: ainda não começou (Next.js 16 + Tailwind v4, conforme o DESIGN.md).

## Tokens

`docs/design/tokens.json` é a fonte. `tokens.css`, `tailwind-theme.css`, `motion.ts` e `preview.html` são gerados a
partir dele pelo `ds_build.py` do repositório flowlyssxz:

```bash
python3 ../flowlyssxz/skills/flowlyssxz/scripts/ds_build.py docs/design/tokens.json
```
