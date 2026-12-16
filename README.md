# Site UP Bioprodutos

Site institucional de uma página, em português (`/`) e inglês (`/en/`). Usa a mesma base do `site-bronze`: Next.js 16 com exportação estática, next-intl, Tailwind v4 e hospedagem no GitHub Pages por GitHub Actions (`.github/workflows/deploy.yml`).

- Textos: `messages/pt.json` e `messages/en.json`. Regra do conteúdo: **nenhum número no site**.
- Página: `src/app/[locale]/page.tsx`. Cabeçalho: `src/components/SiteHeader.tsx`.
- Contatos e parceiros: `src/lib/site.ts`.
- Imagens: `public/images/` (fotos da apresentação e quadros extraídos dos vídeos da pasta OneDrive "SITE UPB").
- Vídeos: `public/videos/` (`destilacao.mp4` no fundo do topo). A seção da planta piloto usa fotos (`planta-piloto`, `piloto-tanques`, `piloto-reator-painel`, `piloto-interior`).
- Domínio: `public/CNAME` → `upbioprodutos.com.br`.

## Comandos

- `npm run dev`: servidor de desenvolvimento (abra `/pt` ou `/en`)
- `npm run build`: gera `out/`, que é o site publicado
- `npm run lint` / `npm run typecheck`

## Publicação (ainda não feita)

1. Criar o repositório no GitHub e fazer push na branch `main`.
2. Em Settings → Pages, em Source, escolher **GitHub Actions**.
3. No Registro.br, apontar os registros A para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
