# castrogusttavo.com.br

Site pessoal de **Gusttavo Castro**, engenheiro backend: quem sou, no que estou trabalhando e dois cases de produto (Stratus e Adaptworks).

**Online:** [castrogusttavo.com.br](https://castrogusttavo.com.br)

## O que tem aqui

- **Home** com apresentação, empresas, projetos e contatos. O botão "Agende um horário" abre a agenda do Cal.com dentro de um diálogo, sem sair do site.
- **Cases** em `/works/stratus` e `/works/adaptworks`, com métricas, decisões de arquitetura, gráficos e um carrossel de imagens que abre em tela grande.
- **Prévia ao passar o mouse** nos links externos, usando o `og:image` da página de destino, buscado no servidor e guardado em cache.
- **SEO, AEO e GEO:** `metadataBase`, sitemap, `robots.txt`, JSON-LD (`Person` e `WebSite`), imagem Open Graph gerada, favicon redondo e `llms.txt` para buscadores de IA.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components) e React 19 |
| Estilo | Tailwind CSS 4 |
| Componentes | `@ui-sdk/react` (carrossel, diálogo, botão), `@base-ui/react` (prévia de links) |
| Gráficos dos cases | componentes do [mdxcn](https://www.mdxcn.dev/), com `motion` |
| Qualidade | Biome (lint e formatação) |
| Hospedagem | Vercel, com o Cloudflare na frente (DNS e proxy) |
| Pacotes | Bun |

## Como rodar

Requer [Bun](https://bun.sh).

```bash
bun install
bun dev
```

Abra [http://localhost:3000](http://localhost:3000).

| Comando | O que faz |
| --- | --- |
| `bun dev` | servidor de desenvolvimento |
| `bun run build` | build de produção |
| `bun start` | serve o build de produção |
| `bun run lint` | checa o código com o Biome |
| `bun run format` | formata o código com o Biome |

Não há variáveis de ambiente: o site não usa banco de dados nem chaves.

## Estrutura

```
app/
  page.tsx                  home (servidor)
  works/<empresa>/page.tsx  um case por empresa
  layout.tsx, json-ld.tsx   metadados e dados estruturados
  sitemap.ts, robots.ts     indexação
  opengraph-image.tsx       imagem de compartilhamento
components/
  home-content.tsx          conteúdo da home
  work-page.tsx             layout dos cases (cabeçalho, metadados, seções)
  work-carousel.tsx         carrossel com diálogo de imagem ampliada
  cal-dialog.tsx            agenda do Cal.com em diálogo
  meta-link.tsx, link-preview.tsx   links com prévia ao passar o mouse
  graph-*.tsx, decision.tsx gráficos e cartões de decisão (mdxcn)
lib/
  site.ts                   nome, URL e descrição do site
  og-image.ts               busca e cache do og:image
public/
  works/<empresa>/          imagens dos cases (webp, 1600x1000)
  llms.txt                  resumo do site para IAs
```

## Como adicionar um case

1. Crie `app/works/<empresa>/page.tsx` com `WorkPage` e `WorkSection`. Use a página da Adaptworks como modelo.
2. Coloque as imagens em `public/works/<empresa>/`, em webp 1600x1000, e liste-as em `WorkCarousel`.
3. Se uma imagem for de outro domínio, libere o host em `images.remotePatterns` no `next.config.ts`.
4. Inclua a rota em `app/sitemap.ts`.

## Desempenho

Medido no [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fcastrogusttavo.com.br) em 04/12/2026:

| | Mobile | Desktop |
| --- | --- | --- |
| Desempenho | 99 | 100 |
| Acessibilidade | 100 | 100 |
| Práticas recomendadas | 100 | 100 |
| SEO | 100 | 100 |

## Deploy

Cada push na `main` publica sozinho na Vercel. Pull requests ganham um link de prévia.

O domínio é gerenciado no registro.br, com o DNS no Cloudflare e a Vercel como origem. Se uma mudança publicada não aparecer, é quase sempre cache do navegador: recarregue com `Ctrl+Shift+R`.

## Licença

O código está público para consulta e inspiração, mas **não tem licença de reutilização**: todos os direitos são reservados ao autor. Se quiser usar algo, abra uma issue ou fale comigo.

Os textos, as fotos e a identidade do site são do autor. As imagens dos cases (`public/works/`) mostram produtos e sites de terceiros, a Stratus e a Adaptworks, e pertencem às respectivas empresas. Elas aparecem aqui só para ilustrar o trabalho e não podem ser reutilizadas.
