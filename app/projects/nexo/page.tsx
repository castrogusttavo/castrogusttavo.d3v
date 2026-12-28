import type { Metadata } from "next";
import Image from "next/image";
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
import { getRepoCommits } from "@/lib/get-repo-commits";
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd, PERSON_ID } from "../../json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Nexo: gestão de projetos para times e agentes de IA",
  description:
    "Gestão de projetos e conhecimento para times e agentes de IA, construída e operada por uma pessoa só. Cinco incidentes reais de produção e o que cada um virou em teste, alarme e decisão.",
  path: "/projects/nexo",
  ownImage: true,
});

const REPO = "castrogusttavo/nexo";

const highlights = [
  {
    title: "Issues e ciclos",
    description: "O trabalho do time organizado em issues e ciclos.",
  },
  {
    title: "Wiki e documentação",
    description: "O conhecimento fica no mesmo lugar que o trabalho.",
  },
  {
    title: "Feito para agentes de IA",
    description: "Pensado para times que trabalham junto com agentes.",
  },
  {
    title: "Exclusão de conta",
    description: "Com carência de 30 dias, por causa da LGPD.",
  },
  {
    title: "Testes contra o build real",
    description:
      "A suíte de navegador roda no build que vai pra produção, com a política de segurança ligada.",
  },
  {
    title: "Alarmes no Slack",
    description:
      "O Sentry monitora a aplicação, e um job que desiste faz barulho.",
  },
];

export default function NexoPage() {
  return (
    <ProjectPage>
      <PageJsonLd
        name="Nexo"
        path="/projects/nexo"
        entity={{
          "@type": "SoftwareApplication",
          name: "Nexo",
          description:
            "Plataforma de gestão de projetos e conhecimento para times e agentes de IA.",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          sameAs: [
            "https://nexopm.com",
            "https://github.com/castrogusttavo/nexo",
          ],
          author: { "@id": PERSON_ID },
        }}
      />
      <ProjectHeader>
        <div>
          <ProjectTitle>Nexo</ProjectTitle>
          <ProjectLead>
            Planeje o trabalho e guarde o que o time sabe, junto com seus
            agentes de IA.
          </ProjectLead>
        </div>
        <ProjectAction href="https://nexopm.com">Abrir o Nexo</ProjectAction>
      </ProjectHeader>

      <Image
        src="/projects/nexo/home.webp"
        alt="Página inicial do Nexo, com o título Gestão de projetos e conhecimento para equipes humanas e agentes de IA"
        width={1600}
        height={1000}
        preload
        sizes="(min-width: 960px) 928px, 100vw"
        className="h-auto w-full border border-(--ui-border)"
      />

      <ProjectSection label="Atividade">
        <div className="min-w-0">
          <Suspense fallback={<GitHubContributionsFallback />}>
            <GitHubContributions
              contributions={getRepoCommits(REPO)}
              githubUrl={`https://github.com/${REPO}/commits`}
              className="mx-0 py-0"
            />
          </Suspense>
        </div>
      </ProjectSection>

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            O Nexo é uma plataforma de gestão de projetos e conhecimento para
            times e agentes de IA: issues, ciclos, wiki e documentação no mesmo
            lugar.
          </p>
          <p>
            Eu construo e opero tudo sozinho, do banco ao deploy. É o projeto em
            que mais estou aprendendo backend, infraestrutura, observabilidade e
            arquitetura.
          </p>
          <p>
            Ainda não tem cliente, então os incidentes daqui não afetaram
            ninguém de verdade. Mas todos aconteceram em produção, e cada um
            virou um teste, um alarme ou uma decisão.
          </p>
        </Prose>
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

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            Voltei a excluir contas de quem já tinha criado conteúdo, corrigindo
            12 relações sem onDelete e criando um alarme no Slack para o job que
            desiste.
          </Step>
          <Step>
            Religuei a CSP e o HSTS, fora do ar por cerca de 6 meses, tirando o
            proxy.ts do .dockerignore e criando um teste que falha se isso se
            repetir.
          </Step>
          <Step>
            Fechei um vazamento de ids de workspace e de usuário no payload da
            página, levando a checagem de acesso para onde o dado é lido.
          </Step>
          <Step>
            Impedi o cliente de escolher o próprio IP nos limites de login e nos
            registros de consentimento, lendo o X-Forwarded-For pela direita.
          </Step>
          <Step>
            Protegi a produção de uma imagem retirada do ar, trocando a MinIO
            por um fork mantido e fixado numa versão.
          </Step>
        </StepList>
      </ProjectSection>

      <ProjectSection label="Ficha">
        <DetailList>
          <Detail label="Período">2026</Detail>
          <Detail label="Cargo">Projeto próprio</Detail>
          <Detail label="Stack">
            Next.js, React, TypeScript, Prisma, PostgreSQL, Redis e BullMQ
          </Detail>
          <Detail label="Escala">
            1.614 commits, 132 releases, 8 ADRs e 5 postmortems
          </Detail>
        </DetailList>
      </ProjectSection>

      <ProjectSection label="Links">
        <LinkList className="flex gap-4">
          <ExternalLink href="https://nexopm.com">Site</ExternalLink>
          <ExternalLink href="https://github.com/castrogusttavo/nexo">
            GitHub
          </ExternalLink>
        </LinkList>
      </ProjectSection>
    </ProjectPage>
  );
}
