import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDialog } from "@/components/contact-dialog";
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
      "Os áudios do WhatsApp são transcritos, inclusive no chamado, e dá pra ler a conversa sem dar play.",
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

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            No painel antigo, em PHP, uma busca levava de 5 a 7 segundos e
            travava a sessão. O usuário não ficava esperando: ele saía da
            plataforma.
          </p>
          <p>
            Inúmeros clientes reclamavam. Mas a gente tem cliente 24/7, e uma
            mudança grande no banco e na plataforma era complicada. Então
            resolvi migrar pra algo moderno e performático, em TypeScript.
          </p>
          <p>
            Esse app novo é o Steel. Ele junta chamados, CRM e WhatsApp num só
            lugar, com uma IA que conhece os três. Cada workspace liga os
            módulos que usa e, se quiser, guarda os dados de cada um no próprio
            Postgres.
          </p>
          <p>
            Na Adaptworks, eu era parte de uma equipe de 8 pessoas. Aqui, lidero
            um software completo sozinho, usado por 1000+ pessoas em 12
            empresas. É intrigante, e dá medo: um erro meu pode virar prejuízo
            pra um cliente.
          </p>
        </Prose>
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            A busca que levava de 5 a 7 segundos responde em cerca de 700 ms no
            app novo, uns 88% mais rápido. Redesenhei os índices e usei a busca
            nativa do PostgreSQL (full-text search).
          </Step>
          <Step>
            A IA travava depois de uma ou duas perguntas: cada uma era cobrada
            de US$ 49 a 94, numa cota de US$ 50 por mês. Resolvi cobrando o
            preço real do modelo e cortando até 92% do que ia pra IA no começo
            da conversa (os tokens).
          </Step>
          <Step>
            Fora da resposta automática do WhatsApp, a IA não apaga nada nem
            fala com cliente sem uma pessoa confirmar. E, nas consultas dela, o
            próprio banco só mostra os dados da empresa em que ela está (usuário
            restrito e RLS no PostgreSQL).
          </Step>
          <Step>
            A IA achava a informação certa, mas só recebia um pedaço dela.
            Ajustei a busca e passei a mandar o trecho inteiro: as respostas
            certas foram de 34% pra 94%, num teste com 99 perguntas sobre uma
            empresa fictícia (busca híbrida com pgvector).
          </Step>
          <Step>
            Se a OpenAI ou a Anthropic cai, as respostas automáticas continuam:
            o sistema passa sozinho pra outro modelo habilitado (failover com
            circuit breaker em Redis).
          </Step>
          <Step>
            Mudança aprovada nos testes vira versão nova sozinha, sem ninguém
            publicar na mão. Foram 133 nas primeiras 14 semanas do Steel (um
            release a cada CI verde na main).
          </Step>
          <Step>
            Uma mudança aprovada levava uns 55 minutos pra chegar no ar, porque
            as mesmas checagens se repetiam no caminho. Reorganizei pra cada uma
            rodar uma vez só, e caiu pra 8 minutos (quality gates em estágios no
            CI/CD).
          </Step>
          <Step>
            Os testes automáticos cobrem 94% da lógica do sistema. A maior parte
            roda antes de cada versão sair, e o resto toda noite (unit e
            integração no CI, e2e e cobertura à noite).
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

      <ProjectSection label="Contato">
        <Prose>
          <p>
            Um engenheiro, e 1000+ pessoas usando o que ele faz. Se você precisa
            de alguém que pega o problema do começo ao fim, me chama.
          </p>
          <div>
            <ContactDialog />
          </div>
        </Prose>
      </ProjectSection>
    </ProjectPage>
  );
}
