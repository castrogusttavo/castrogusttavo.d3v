import type { Metadata } from "next";
import Image from "next/image";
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
import { getRepoCommits } from "@/lib/get-repo-commits";
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd, PERSON_ID } from "../../json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Nexo: gestão de projetos para times e agentes de IA",
  description:
    "Gestão de projetos e conhecimento para times e agentes de IA, construída e operada por uma pessoa só. Cinco incidentes reais e o que cada um virou em teste, alarme e decisão.",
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

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            Por cerca de 6 meses, duas proteções de segurança do Nexo ficaram
            fora do ar, sem nenhum aviso. Num software feito pra empresas, foi o
            incidente que mais me deu frio na barriga.
          </p>
          <p>
            O Nexo é uma plataforma de gestão de projetos e conhecimento para
            times e agentes de IA: issues, ciclos, wiki e documentação no mesmo
            lugar. Eu construo e opero tudo sozinho, do banco ao deploy.
          </p>
          <p>
            Ainda não tem cliente, então os incidentes daqui não afetaram
            ninguém de verdade. Mesmo assim, escrevi um postmortem de cada um:
            pra aprender e pra começar uma cultura que vai facilitar os
            processos no futuro.
          </p>
        </Prose>
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            Religuei as duas proteções de segurança que tinham ficado fora do ar
            e criei um teste que falha se isso se repetir (CSP e HSTS, com o
            proxy.ts barrado no .dockerignore).
          </Step>
          <Step>
            A exclusão de conta falhava em silêncio quando a conta já tinha
            conteúdo criado. Corrigi, e agora chega um alerta no Slack se uma
            exclusão desistir (eram 12 relações sem onDelete no banco).
          </Step>
          <Step>
            Uma página podia entregar códigos internos antes de conferir se a
            pessoa tinha aceitado os termos. Fechei isso conferindo no ponto em
            que o dado é lido, e não só na entrada da página (ids de workspace e
            de usuário no payload).
          </Step>
          <Step>
            Dava pra escolher o endereço de IP que o sistema usava no limite de
            tentativas de login e nos registros de consentimento. Hoje ele vem
            de uma parte que o visitante não controla (X-Forwarded-For lido pela
            direita).
          </Step>
          <Step>
            O programa que guarda os arquivos do Nexo foi tirado do ar por quem
            publicava, e a produção rodava uma cópia que não dava mais pra
            baixar. Troquei por uma alternativa mantida, presa numa versão (da
            MinIO pro Silo).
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
              githubUrl={`https://github.com/${REPO}/commits`}
              className="mx-0 py-0"
            />
          </Suspense>
        </div>
      </ProjectSection>

      <ProjectSection label="Ficha">
        <DetailList>
          <Detail label="Período">2026</Detail>
          <Detail label="Stack">
            Next.js, React, TypeScript, Prisma, PostgreSQL, Redis e BullMQ
          </Detail>
          <Detail label="Escala">
            1.614 commits, 134 releases, 8 ADRs e 5 postmortems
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

      <ProjectSection label="Contato">
        <Prose>
          <p>
            O Nexo ainda não tem cliente, mas eu cuido dele como se tivesse. Se
            é esse cuidado que falta no seu produto, me chama.
          </p>
          <div>
            <ContactDialog />
          </div>
        </Prose>
      </ProjectSection>
    </ProjectPage>
  );
}
