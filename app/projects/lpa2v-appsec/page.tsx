import type { Metadata } from "next";
import { Suspense } from "react";
import { CodeBlock } from "@/components/code-block";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/github-contributions";
import { LpaPlayground } from "@/components/lpa-playground";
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
  title: "LPA2v-AppSec: triagem de achados de SAST, SCA e DAST",
  description:
    "Um cluster de neurônios paraconsistentes para triar achados de SAST, SCA e DAST: de 559 achados reais, o limiar simples tratou todos como alerta e 382 eram falsos.",
  path: "/projects/lpa2v-appsec",
  ownImage: true,
});

const REPO = "castrogusttavo/lpa2v-appsec";

const highlights = [
  {
    title: "Conflito como resposta",
    description:
      "Quando as evidências se contradizem, o achado vai como inconsistente para revisão.",
  },
  {
    title: "Duas agregações",
    description:
      "A média ponderada define a severidade, e os extremos dos scanners mostram a contradição.",
  },
  {
    title: "Contexto no cálculo",
    description:
      "Código de teste e janela de pentest baixam a severidade, sem abrir revisão humana.",
  },
  {
    title: "Persistência de 3 scans",
    description:
      "Um pico isolado ou um scanner instável não dispara alerta crítico sozinho.",
  },
  {
    title: "12 cenários",
    description:
      "De um scanner instável a uma execução remota de código confirmada.",
  },
  {
    title: "Reproduzível",
    description:
      "Com a mesma semente, qualquer pessoa chega nos mesmos números.",
  },
];

const setup = `pnpm install
pnpm sim
pnpm test`;

export default function Lpa2vAppsecPage() {
  return (
    <ProjectPage>
      <PageJsonLd
        name="LPA2v-AppSec"
        path="/projects/lpa2v-appsec"
        entity={{
          "@type": "SoftwareSourceCode",
          name: "LPA2v-AppSec",
          description:
            "Simulador open-source que tria achados de SAST, SCA e DAST com lógica paraconsistente.",
          codeRepository: "https://github.com/castrogusttavo/lpa2v-appsec",
          programmingLanguage: "TypeScript",
          author: { "@id": PERSON_ID },
        }}
      />
      <ProjectHeader>
        <div>
          <ProjectTitle>LPA2v-AppSec</ProjectTitle>
          <ProjectLead>
            Quando os scanners discordam, não force um veredito: mostre o
            conflito.
          </ProjectLead>
        </div>
        <ProjectAction href="https://github.com/castrogusttavo/lpa2v-appsec">
          Ver no GitHub
        </ProjectAction>
      </ProjectHeader>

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
            O LPA2v-AppSec é um simulador open-source que tria achados de SAST,
            SCA e DAST com lógica paraconsistente.
          </p>
          <p>
            Em vez de um veredito só, cada fonte dá dois números: quanto a
            evidência favorece a vulnerabilidade (μ) e quanto ela contradiz (λ).
            Os dois podem ser altos ao mesmo tempo, e isso não é empate, é
            conflito.
          </p>
          <p>
            Cada fonte tem um neurônio, e um neurônio mestre decide a classe:
            normal, atenção, degradação, crítico ou inconsistente.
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

      <ProjectSection label="Playground">
        <LpaPlayground />
      </ProjectSection>

      <ProjectSection label="Rodar local">
        <CodeBlock code={setup} />
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            Elevei a precisão da triagem de 31,66% para 86,84% em 559 achados
            reais, cortando os alertas de 559 para 152 sem recalibrar o cluster.
            O recall caiu de 100% para 74,58%.
          </Step>
          <Step>
            Zerei os 2.493 falsos positivos do limiar simples na simulação,
            exigindo corroboração entre domínios. O preço foi o recall cair de
            86,8% para 65,6%.
          </Step>
          <Step>
            Roteei os 300 eventos do cenário waf-shield para inconsistente,
            olhando os extremos dos scanners em vez de só a média.
          </Step>
        </StepList>
      </ProjectSection>

      <ProjectSection label="Ficha">
        <DetailList>
          <Detail label="Período">2026</Detail>
          <Detail label="Cargo">Projeto próprio</Detail>
          <Detail label="Stack">TypeScript e Python</Detail>
          <Detail label="Escala">
            559 achados reais, 5 aplicações e 12 cenários
          </Detail>
        </DetailList>
      </ProjectSection>

      <ProjectSection label="Links">
        <LinkList className="flex gap-4">
          <ExternalLink href="https://github.com/castrogusttavo/lpa2v-appsec">
            GitHub
          </ExternalLink>
        </LinkList>
      </ProjectSection>
    </ProjectPage>
  );
}
