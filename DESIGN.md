# DESIGN.md

## Product

Site pessoal de Gusttavo Castro (castrogusttavo.com.br): apresentação, projetos e cases.
Peça atual: um componente de tabela com ordenação por coluna.

## Audience and voice

Recrutador de RH, recrutador técnico, engenheiro e banca. pt-BR, frases curtas e diretas. A prosa é do Gusttavo (ver `CLAUDE.md`).

## Mood

(assumido) Sóbrio e técnico: tema escuro, tons neutros, Geist e Geist Mono, pouco enfeite.

## Brand

- Design system source: `app/globals.css` (tokens) e `@ui-sdk/core/web.css` (visual padrão dos componentes).
- Rótulos pequenos em maiúsculas: `text-xs font-medium uppercase tracking-[0.03em]`.
- Ícones: (assumido) Hugeicons, como em `components.json`.

## References

- **UI SDK, visual padrão.** Usar: bordas, raios, hover e foco dos componentes dele. Evitar: (em aberto).

## Constraints

- Next.js 16, React 19, Tailwind CSS 4 e `@ui-sdk/react`.
- Acessibilidade: `<table>` nativa, ordenação por teclado e `aria-sort`.
- Funcionar em tela de celular sem quebrar a página.
- Só tokens, sem cores soltas.

## Decisions log

- 2026-12-25: a tabela fica neste site, sem criar uma lib nova.
- 2026-12-25: a primeira versão tem ordenação por coluna, sem seleção de linhas.

- 2026-12-27: bloco de código em `components/code-block.tsx`, cantos retos e borda `--ui-input` como o `Button` do ui-sdk, botão de copiar no canto superior direito; usado em `app/works/stratus`.

- 2026-12-27: as peças da página do Stratus viraram componentes de composição em `components/project-page.tsx`, para reuso em outras páginas.

- 2026-12-27: os labels das páginas de projeto ficam em português (Atividade, Visão geral, Destaques, Feitos, Ficha, Links).

- 2026-12-27: sem mdxcn nas páginas de projeto; Destaques e Feitos são texto, no formato XYZ.

- 2026-12-27: posts do blog em MDX (`content/blog`), estilizados em `mdx-components.tsx` sem o plugin typography, com coluna `max-w-160` e avatar fixo que volta para `/blog`.

- 2026-12-27: destaque de texto (`components/highlight.tsx`) com fundo `--foreground` e letra `--background`, cantos retos, crescendo da esquerda, um depois do outro; pronto e parado com movimento reduzido ou sem JavaScript.
- 2026-12-29: `/skills` (`app/skills/page.tsx`) é uma lista única, sem seções nem descrições, com nome e autor de cada skill no `Button` da home, na coluna `max-w-120`; entra pela busca de comandos.
- 2026-12-29: em `/skills`, cada kit (`craft`, `cloudflare`, `devroot`, `principle`) é um item do `Accordion` do ui-sdk, no contorno do botão da home; skill única segue como linha com link. Escolhido no lugar de seções abertas e de cartões.
- 2026-12-30: nas páginas de `/works` e `/projects`, Feitos vem antes de Destaques: o resultado aparece antes das funções do produto.
- 2026-12-30: Feitos de Stratus, Nexo e Adaptworks abrem com o problema e o resultado em português comum, com a técnica no fim, para o RH também entender.
- 2026-12-30: ordem das páginas de projeto: Visão geral, Feitos, Destaques, Atividade, Ficha, Links e, em Stratus, Adaptworks e Nexo, Contato (uma frase de fechamento e o `ContactDialog`). A história vem antes da prova, o cargo fica só na Ficha dos empregos em `/works` (projeto não tem cargo), e no LPA2v o Playground vem logo depois da Visão geral.
- 2026-12-31: página do Patagochi (`/projects/patagochi`) no molde dos outros projetos, com o vídeo no lugar da imagem larga do Nexo. Toca sozinho, com som e sem controles à vista, por escolha do Gusttavo (`components/autoplay-video.tsx`): uma vez só, e clicar no vídeo pausa ou retoma. Quem abre a página direto ouve a partir da primeira interação, porque o navegador barra o som antes disso. Com movimento reduzido fica a capa até o clique.
- 2026-12-31: a página do Patagochi não tem Atividade, link pro GitHub nem licença, só o site: o código dele vai ser fechado.

## Open questions

- Em qual página a tabela vai aparecer, e com quais dados?
- O `web.css` não estiliza tabelas. Os estilos serão derivados dos tokens e dos componentes existentes.
