@AGENTS.md

# Cases e textos do site

Guia para escrever e montar os cases (`app/works/*`), o sobre mim e qualquer outro texto do site. O leitor é quem avalia o Gusttavo: recrutador de RH, recrutador técnico, engenheiro, banca. O RH costuma ler primeiro e não programa. A ideia central: se uma IA escreveu, ninguém lê. Por isso a prosa é dele.

## Quem faz o quê

- **Gusttavo escreve** o gancho, o conflito, as opiniões, as viradas e o fechamento. Só ele sabe o que aconteceu e o que pensa.
- **O agente monta** a estrutura, os blocos visuais, as perguntas-guia, a folha de material (fatos e números reais, sem prosa) e confere números contra o código e os dados.
- Nunca invente fato, número, história ou opinião dele. Se faltar um dado, pergunte ou deixe um espaço marcado. Dado fictício só em rascunho local, com o título dizendo "DADOS FICTÍCIOS", e nunca vai para commit nem push.
- Todo número da página precisa de origem. Exemplo: os 133 releases do Stratus saem das tags CalVer de `steel-so/steel` (`projects/steel/steel`), nas 14 primeiras semanas a partir de 2026-07-13, contando cada tag como um release, inclusive as de sufixo.
- Origem dos outros números do Stratus, conferidos em 2026-12-30 na `origin/main` do Steel (refaça a conta antes de atualizar a página):
  - Ficha: `route.ts` dentro de `app/api`, arquivos `.test.*` e ADRs numeradas em `docs/adr`.
  - Cobertura de 94%: job "Coverage Report" do `nightly.yml`. Os antigos 98% e o piso de 95% não valem mais: o piso é 70% e roda à noite (ADR 0088). Não escreva "de 0%": o repositório do Steel já nasceu com 113 arquivos de teste, herdados do Nexo.
  - Busca de 5–7 s pra ~700 ms: compara o painel antigo em PHP e MariaDB com o app novo. Medido pelo Gusttavo (confirmado em 2026-12-30); a medição não está nos documentos do Steel.
  - De 55 pra 8 minutos, do push na `main` até a homologação: os 55 são a mediana da ADR 0088, por decisão do Gusttavo (a nossa conta, em 127 entregas desde 2026-11-14, deu 36). Os 8 são a mediana entre o início do CI na `main` e o fim do `cd.yml`, em 14 entregas com sucesso depois de 2026-12-29 12:10. A amostra do depois é pequena: meça de novo. A queda veio da reorganização dos quality gates no CI/CD.
  - 1000+ pessoas em 12 empresas: vem do Gusttavo, confirmado em 2026-12-30. Não dá pra conferir pelo código.
  - De 34% pra 94% de respostas certas: ADR 0105, com base fictícia. A página precisa dizer que o teste é fictício.

## Estrutura de um case

Cada case conta uma história, não lista tópicos. O esqueleto:

1. **Gancho** (primeiros 5 segundos): uma pergunta ou uma situação que o leitor reconhece. Sem apresentação pessoal.
2. **Conflito**: o auge, com detalhe específico (o número, o cliente, a hora).
3. **Jornada**: o caminho até a solução, incluindo o que deu errado.
4. **Resolução**: o valor entregue, com dado concreto. A linha de resultado segue o XYZ do Google: *realizei X, medido por Y, fazendo Z*.
5. **Fechamento**: uma lição ou próximo passo honesto, que leva a um call-to-action.

Regras de montagem:

- **3 pontos principais**, cada um com sua mini-história, e pontos menores entre eles. Se nem tudo cabe, corta.
- Organize por **conflito**, não por tema técnico.
- Todo projeto tem: uma frase que explica o problema, um **antes x depois** prático e screenshots.
- A apresentação pessoal não abre a página: começa direto na história. A ficha com empresa, cargo, período e link continua no topo, porque dá o contexto mínimo (o `WorkPage` aceita `metaPosition="end"`, mas o Gusttavo preferiu o topo).
- O XYZ é a frase de resolução. Não substitui a história, e o STAR é raso demais para isso.

## Aberturas

Os dois primeiros parágrafos decidem se o leitor fica. Quatro formatos:

1. **História pessoal**: "Semana passada eu passei 4 horas debugando uma vírgula fora do lugar…". Gera identificação.
2. **Dado surpreendente com fonte**: dado mais origem dá autoridade e curiosidade.
3. **Opinião controversa**: "Você não precisa de microsserviços." Gera reação.
4. **Pergunta direta**: o leitor responde de cabeça.

Os exemplos acima são ilustrativos. Na página só entra o que aconteceu de verdade. Não cite o número de Stanford sobre "22 vezes mais lembrado": a origem não foi confirmada.

## Tom

- Frases curtas e diretas. "Você" e "eu". Perguntas retóricas.
- Opinião, não neutralidade. Diga o que acha, inclusive do que deu errado.
- O mínimo de jargão. Se o termo não é necessário, troque.
- Nos **Feitos** de Stratus, Nexo e Adaptworks, primeiro o problema e o que melhorou, em português comum; a técnica vem no fim, de preferência entre parênteses. LPA2v e GHP continuam técnicos, porque quem abre já é da área.
- Escreva como se fala em pt-BR: "pra", "a gente", "tava". Referência: "lembra do login que sempre caía? resolvi de vez", e não "refatorei o login com strategy". Nada mais solto que isso ("tá", "né", "cê") sem ele pedir.
- Parágrafos de 2 a 4 frases, no máximo 5.

Na explicação:

- O **porquê antes do como**.
- **Analogia do dia a dia** para o que for abstrato.
- **Um exemplo concreto** para cada conceito.
- Código curto, em blocos de **até 50 linhas**.

## Sobre mim

O texto da home é o original, com ajustes leves. O Gusttavo testou uma reescrita em forma de história (Ponto A → Virada → Ponto B) e preferiu voltar: o foco do trabalho de escrita são os **cases**. Não reescreva o sobre sem ele pedir. Ajustes de revisão (erro de digitação, vírgula) podem ser feitos.

## Componentes (mdxcn)

Os componentes do [mdxcn](https://www.mdxcn.dev/docs) vivem em `components/` e `lib/`, instalados do registry `@mdxcn` (configurado em `components.json`). São desenhos em texto e glifos, não SVG.

- `WorkPage` envolve o conteúdo em `<GraphFrameProvider frame="none">`: as figuras não têm caixa e o título fica acima. Uma figura pode passar `frame` para mudar.
- No máximo **duas figuras por seção**. Prefira o componente que casa com o formato do dado (a lista completa está em <https://mdxcn.dev/llms.txt>).
- Animação usa `m` com `LazyMotion` (`domAnimation`), nunca `motion`, para o bundle ficar leve. Ao instalar do registry, converta `motion.` para `m.`.
- Quatro arquivos têm versão local e **não podem ser sobrescritos** pelo registry: `components/ui/graph-frame.tsx`, `components/decision.tsx`, `components/graph-stat.tsx`, `components/graph-spec.tsx`. Se o CLI sobrescrever, restaure com `git checkout`.
- `components/graph-tree.tsx` tem um ajuste local: o ramo (`└─`) usa `whitespace-pre`. Sem isso o `nowrap` colapsa o recuo e uma árvore aninhada sai toda no mesmo nível. Preserve ao reinstalar.
- Os adaptadores de Comark e Knap (`graph-comark`, `graph-knap`, `lib/index.ts`, `lib/filters.ts`) foram removidos porque assumem o layout `registry/default`. Instale só se for usar.
- Gráfico só com número exato. `GraphSlope` e `GraphBullet` exigem valor numérico: não use ponto médio de uma faixa.
- Antes de commitar, rode `bunx --bun tsc --noEmit` e `bunx --bun biome check` nos arquivos que mudou. O Biome reclama de `noArrayIndexKey` nos arquivos do registry: é ruído conhecido.

## Estado atual

Os três cases estão reorganizados em histórias (gancho com fato, três histórias, fechamento com call-to-action):

- `app/works/stratus/page.tsx`: IA que custava mais que a cota, soltar versão sem revisão, painel PHP que travava 15 s. Dados vêm das ADRs e das tags de `projects/steel/steel`.
- `app/works/adaptworks/page.tsx`: usuário que desistia na página da certificação, desconto que o pagamento nem sempre aceitava, a migração de frontend pra backend. Não há repositório (é privado, nos servidores da empresa): os fatos vêm do Gusttavo.
- `app/projects/nexo/page.tsx`: cinco incidentes dos postmortems de `projects/nexo/docs/postmortems` (exclusão de conta, CSP e proxy ausente, STR-61, X-Forwarded-For, MinIO). Índice em `components/work-toc.tsx` (`WorkSection` aceita `id`). O Nexo não tem clientes: nunca diga que afetou usuários. O da MinIO parou o CI e o ambiente local, não a produção. Capturas em `public/projects/nexo/`; a da página de status foi tirada de propósito.
- `app/projects/lpa2v-appsec/page.tsx`: projetos ficam em `/projects/`, empregos em `/works/`. Tem o playground interativo (`components/lpa-playground.tsx`, lógica em `lib/lpa.ts`, cópia fiel de `src/core/paraconsistent.ts` e `src/cluster/masterNeuron.ts` do repo). Se a lógica do repo mudar, atualize `lib/lpa.ts` junto.
- `app/projects/patagochi/page.tsx`: vídeo de apresentação, sem Atividade e sem GitHub (só o site, por decisão do Gusttavo). O vídeo é o `1-patagochi-deitado.mp4` em `public/projects/patagochi/`, comprimido (720p, 30 quadros, cor `yuv420p`), com legendas em `legendas.vtt`: se trocar o vídeo, refaça a capa e as legendas. Os fatos vêm do `DESIGN.md` e do código do repo `patagochi`, na `main`.

Pendências que dependem dele:

- A Visão geral de Stratus, Adaptworks e Nexo foi montada em 2026-12-30 com as respostas do Gusttavo (busca que travava a sessão, clientes 24/7, equipe de 8 na Adaptworks, medo de dano financeiro, pesquisa do Marketing, dev sênior, postmortem como cultura). Os Feitos ainda são rascunho do agente, só com fatos. O fechamento (seção Contato) saiu de exemplos do agente que ele aprovou em 2026-12-30.
- Adaptworks: não há antes e depois (o print e o Lighthouse antigos não foram achados; o Internet Archive tem cópias de 06/12/2023 e 12/12/2024, mas o Gusttavo não conseguiu usá-las). A página só afirma o que ele sustenta. Não reconstrua um "antes" de memória.
- Stratus: os pontos menores (camadas, permissões, backup, MCP) ainda têm o tom técnico antigo.
- LPA2v: quando o artigo sair, entra o link e, se ele quiser, as figuras (hoje fora do site de propósito).
- Patagochi: Visão geral e Feitos são rascunho do agente, só com fatos. A troca do modelo de escuta (erro de 20,3% pra 6,5% em 12 frases técnicas) ficou de fora porque em 2026-12-31 ainda estava só no branch `installers`; entra quando for publicada, dizendo o tamanho do teste.
