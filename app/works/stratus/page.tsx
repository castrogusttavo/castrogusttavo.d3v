import type { Metadata } from "next";
import { Suspense } from "react";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/github-contributions";
import {
  Detail,
  DetailList,
  ExternalLink,
  Feature,
  FeatureDescription,
  FeatureGrid,
  FeatureTitle,
  LinkList,
  ProjectAction,
  ProjectHeader,
  ProjectLead,
  ProjectPage,
  ProjectSection,
  ProjectTitle,
  Prose,
  Step,
  StepList,
} from "@/components/project-page";
import { type Period, WorkPeriod, WorkTenure } from "@/components/work-period";
import { getRepoCommits } from "@/lib/get-repo-commits";
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd, PERSON_ID } from "../../json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Steel: ServiceDesk, CRM e WhatsApp com IA (Stratus)",
  description:
    "Steel, da Stratus Telecom: chamados, CRM e WhatsApp num só lugar, com IA. Sou o único engenheiro no produto, usado por 1000+ pessoas em 12 empresas.",
  path: "/works/stratus",
  ownImage: true,
});

const PERIOD: Period = { start: "2025-02" };

const REPO = "steel-so/steel";

const highlights = [
  {
    title: "ServiceDesk no padrão ITIL 4",
    description:
      "Incidentes, requisições, mudanças e problemas, com SLA e base de conhecimento.",
  },
  {
    title: "WhatsApp dentro do chamado",
    description:
      "A conversa acontece em tempo real, sem sair do atendimento. Também tem modelos e disparos.",
  },
  {
    title: "IA que pede confirmação",
    description:
      "No modo Build, a Steel AI propõe a mudança e só executa depois que você confirma.",
  },
  {
    title: "Um agente de IA pra cada pessoa",
    description:
      "Cada um cria o seu, com nome, instruções e rotinas. Ele só faz o que você tem permissão pra fazer.",
  },
  {
    title: "Áudio que vira texto",
    description:
      "Os áudios do WhatsApp são transcritos, e dá pra ler a conversa sem dar play.",
  },
  {
    title: "Busca em tudo",
    description:
      "Com Ctrl+K você procura em todos os módulos, com o mais relevante primeiro.",
  },
  {
    title: "Wiki a várias mãos",
    description: "Várias pessoas editam a mesma página ao mesmo tempo.",
  },
  {
    title: "Segundo fator no login",
    description:
      "Código por e-mail ou app autenticador, além de entrar com Google ou GitHub.",
  },
];

export default function StratusPage() {
  return (
    <ProjectPage>
      <PageJsonLd
        name="Stratus"
        path="/works/stratus"
        entity={{
          "@type": "WebPage",
          name: "Stratus",
          author: { "@id": PERSON_ID },
          about: {
            "@type": "Organization",
            name: "Stratus Telecom",
            url: "https://stratustelecom.com.br",
          },
        }}
      />
      <ProjectHeader>
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <ProjectTitle>Stratus - Steel</ProjectTitle>
            <WorkTenure {...PERIOD} />
          </div>
          <ProjectLead>
            Atenda, venda e converse com o cliente num lugar só, com IA.
          </ProjectLead>
        </div>
        <ProjectAction href="https://homologacao.stratustelecom.com.br">
          Abrir o Steel
        </ProjectAction>
      </ProjectHeader>

      <ProjectSection label="Atividade">
        <div className="min-w-0">
          <Suspense fallback={<GitHubContributionsFallback />}>
            <GitHubContributions
              contributions={getRepoCommits(REPO)}
              className="mx-0 py-0"
            />
          </Suspense>
        </div>
      </ProjectSection>

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            O Steel é a plataforma da Stratus Telecom que junta chamados, CRM e
            WhatsApp num só lugar, com uma IA que conhece os três. É pra empresa
            que quer atender, vender e conversar com o cliente sem espalhar isso
            em vários sistemas.
          </p>
          <p>
            O dia a dia fica num workspace só. A caixa de entrada reúne o que
            chega de todos os módulos, e a busca acha um chamado, uma
            oportunidade ou uma conversa sem você precisar lembrar onde estava.
          </p>
          <p>
            Cada workspace liga os módulos que usa e, se quiser, guarda os dados
            de cada um no próprio Postgres. Hoje eu sou o único engenheiro no
            produto, usado por 1000+ pessoas em 12 empresas.
          </p>
        </Prose>
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            A IA travava depois de uma ou duas perguntas: cada uma era cobrada
            de US$ 49 a 94, numa cota de US$ 50 por mês. Resolvi cobrando o
            preço real do modelo e cortando até 92% do que ia pra IA no começo
            da conversa (os tokens).
          </Step>
          <Step>
            Os agentes de IA não apagam nada nem mandam mensagem pra cliente sem
            uma pessoa confirmar. E, nas consultas da IA, o próprio banco só
            mostra os dados da empresa em que ela está (usuário restrito e RLS
            no PostgreSQL).
          </Step>
          <Step>
            A IA achava a informação certa, mas só recebia um pedaço dela.
            Ajustei a busca e passei a mandar o trecho inteiro: as respostas
            certas foram de 34% pra 94%, num teste com 99 perguntas sobre uma
            empresa fictícia (busca híbrida com pgvector).
          </Step>
          <Step>
            A busca demorava de 5 a 7 segundos. No app novo, responde em cerca
            de 700 ms, uns 88% mais rápido. Redesenhei os índices e usei a busca
            nativa do PostgreSQL (full-text search).
          </Step>
          <Step>
            Se a OpenAI ou a Anthropic cai, as respostas automáticas continuam:
            o sistema passa sozinho pra outro modelo habilitado (failover com
            circuit breaker em Redis).
          </Step>
          <Step>
            Mudança aprovada nos testes vira versão nova sozinha, sem ninguém
            publicar na mão. Foram 133 nas primeiras 14 semanas do Steel, e o
            caminho da aprovação até o ar caiu de uns 36 pra 8 minutos (um
            release a cada CI verde na main).
          </Step>
          <Step>
            Os testes automáticos cobriam 0% da lógica do sistema e hoje cobrem
            94%. A maior parte roda antes de cada versão sair, e o resto toda
            noite (unit e integração no CI, e2e e cobertura à noite).
          </Step>
          <Step>
            As versões novas pararam de sair porque faltava memória no servidor
            pra montar cada uma. Destravei levando essa etapa pra outra máquina,
            e o servidor só baixa o resultado pronto (build da imagem num runner
            de 16 GB).
          </Step>
          <Step>
            Documentei o produto em 150 páginas públicas, pra quem usa e pra
            quem quer ligar outros sistemas nele (API, CLI, SDK, webhooks e
            MCP).
          </Step>
        </StepList>
      </ProjectSection>

      <ProjectSection label="Destaques">
        <FeatureGrid>
          {highlights.map((highlight) => (
            <Feature key={highlight.title}>
              <FeatureTitle>{highlight.title}</FeatureTitle>
              <FeatureDescription>{highlight.description}</FeatureDescription>
            </Feature>
          ))}
        </FeatureGrid>
      </ProjectSection>

      <ProjectSection label="Ficha">
        <DetailList>
          <Detail label="Período">
            <WorkPeriod {...PERIOD} />
          </Detail>
          <Detail label="Cargo">Engenheiro Backend</Detail>
          <Detail label="Stack">
            Next.js 16, React 19, TypeScript, PostgreSQL 17, Prisma 7, Redis e
            BullMQ
          </Detail>
          <Detail label="Escala">
            1.284 rotas de API, 2.538 arquivos de teste e 107 decisões de
            arquitetura documentadas
          </Detail>
        </DetailList>
      </ProjectSection>

      <ProjectSection label="Links">
        <LinkList className="flex gap-4">
          <ExternalLink href="https://homologacao.stratustelecom.com.br">
            Site
          </ExternalLink>
          <ExternalLink href="https://homologacao.stratustelecom.com.br/status">
            Status
          </ExternalLink>
          <ExternalLink href="https://homologacao.stratustelecom.com.br/changelog">
            Changelog
          </ExternalLink>
          <ExternalLink href="https://homologacao.stratustelecom.com.br/docs">
            Docs
          </ExternalLink>
          <ExternalLink href="https://homologacao.stratustelecom.com.br/dev">
            Para desenvolvedores
          </ExternalLink>
        </LinkList>
      </ProjectSection>
    </ProjectPage>
  );
}
