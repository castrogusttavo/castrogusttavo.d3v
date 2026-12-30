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
            Acabei com o bloqueio da IA depois de uma ou duas perguntas, cada
            uma cobrada de US$ 49 a 94 numa cota de US$ 50 por mês, cortando até
            92% dos tokens e cobrando o preço real do modelo.
          </Step>
          <Step>
            Levei a cobertura de testes de 0% para 98%, separando a suíte em
            unit, integração e e2e e reprovando o CI abaixo de 95%.
          </Step>
          <Step>
            Publiquei 133 releases nas primeiras 14 semanas do Steel, gerando
            uma versão a cada CI verde na main.
          </Step>
          <Step>
            No app novo, reduzi em cerca de 88% o tempo médio de busca, de 5–7 s
            para ~700 ms, com PostgreSQL, índices redesenhados e full-text
            search nativo.
          </Step>
          <Step>
            Mantive as respostas automáticas funcionando quando um provedor cai,
            com failover entre OpenAI e Anthropic e um circuit breaker em Redis.
          </Step>
          <Step>
            Destravei a publicação, parada porque o build estourava a memória do
            servidor, movendo o build da imagem para um runner de 16 GB.
          </Step>
          <Step>
            Documentei o produto em 150 páginas públicas, para usuários e
            desenvolvedores, cobrindo API, CLI, SDK, webhooks e MCP.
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
            1.269 rotas de API, 2.739 arquivos de teste e 74 decisões de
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
