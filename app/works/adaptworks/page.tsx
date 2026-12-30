import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/before-after";
import { ContactDialog } from "@/components/contact-dialog";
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
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd, PERSON_ID } from "../../json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Adaptworks: plataforma de treinamentos SAFe",
  description:
    "Plataforma de uma consultoria de treinamentos Lean-Agile (SAFe) com 7.000+ usuários diários, durante o rebranding e a transformação digital da empresa.",
  path: "/works/adaptworks",
  ownImage: true,
});

const PERIOD: Period = { start: "2024-01", end: "2024-12" };

// O antes x depois aparece sozinho quando este arquivo existir.
const BEFORE = "/works/adaptworks/antes.webp";
const AFTER = "/works/adaptworks/home.webp";
const AFTER_ALT =
  "Página inicial do site da Adaptworks, com o título Pratique SAFe com quem mais entende do assunto no Brasil e os selos de parceiro Government Select e Gold";

const highlights = [
  {
    title: "Catálogo de treinamentos",
    description:
      "Os treinamentos SAFe num lugar só, com selo, carga horária e o caminho para os detalhes.",
  },
  {
    title: "Página da certificação",
    description:
      "Os motivos para fazer, o que se aprende e os tópicos do curso.",
  },
  {
    title: "Checkout",
    description:
      "A compra do treinamento, com os descontos aplicados no pagamento.",
  },
  {
    title: "Implementação SAFe",
    description:
      "O roadmap e os serviços para levar o framework pra dentro da empresa.",
  },
];

export default function AdaptworksPage() {
  return (
    <ProjectPage>
      <PageJsonLd
        name="Adaptworks"
        path="/works/adaptworks"
        entity={{
          "@type": "WebPage",
          name: "Adaptworks",
          author: { "@id": PERSON_ID },
          about: {
            "@type": "Organization",
            name: "Adaptworks",
            url: "https://adapt.works",
          },
        }}
      />
      <ProjectHeader>
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <ProjectTitle>Adaptworks</ProjectTitle>
            <WorkTenure {...PERIOD} />
          </div>
          <ProjectLead>
            Encontre, entenda e compre o seu treinamento SAFe.
          </ProjectLead>
        </div>
        <ProjectAction href="https://adapt.works">Abrir o site</ProjectAction>
      </ProjectHeader>

      {existsSync(join(process.cwd(), "public", BEFORE)) ? (
        <BeforeAfter
          before={{ src: BEFORE, alt: "Site da Adaptworks antes da mudança" }}
          after={{ src: AFTER, alt: AFTER_ALT }}
        />
      ) : (
        <Image
          src={AFTER}
          alt={AFTER_ALT}
          width={1600}
          height={1000}
          preload
          sizes="(min-width: 960px) 928px, 100vw"
          className="h-auto w-full border border-(--ui-border)"
        />
      )}

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            O time de Marketing pesquisou por alguns meses, mediu e mostrou pra
            gente: as pessoas desistiam na página da certificação. No começo,
            parecia só visual ruim. Mas também faltava informação, e alguns
            processos eram lentos e tinham fricção.
          </p>
          <p>
            A Adaptworks é uma consultoria de treinamentos Lean-Agile, pioneira
            em SAFe no Brasil e a única parceira Government Select da Scaled
            Agile no país. Trabalhei na plataforma, onde as pessoas conhecem e
            compram os cursos, durante o rebranding e a transformação digital da
            empresa.
          </p>
          <p>
            Entrei como frontend, numa equipe de 8 pessoas. Quem me abriu o
            caminho pro backend foi um dev sênior, que me mostrou os fluxos e me
            deixou observar e aprender com ele. Hoje eu cuido do backend inteiro
            no{" "}
            <Link
              href="/works/stratus"
              className="text-foreground font-medium no-underline hover:underline"
            >
              Stratus
            </Link>
            .
          </p>
        </Prose>
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            Contribuí para um aumento de 19% nas vendas em três meses, contra o
            mesmo período do ano anterior, mexendo nas páginas, no checkout e no
            contato.
          </Step>
          <Step>
            Na hora de pagar, alguns descontos eram recusados por
            inconsistências no site. Acabei com elas reconstruindo os
            componentes (.NET Framework, Razor e MVVM).
          </Step>
          <Step>
            Melhorei o posicionamento orgânico do site institucional com HTML
            semântico, ajustes de runtime e otimizações de SEO e performance.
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
          <Detail label="Cargo">Programador Frontend</Detail>
          <Detail label="Stack">
            JavaScript, .NET Framework, ASP.NET Razor
          </Detail>
          <Detail label="Escala">7.000+ usuários diários</Detail>
        </DetailList>
      </ProjectSection>

      <ProjectSection label="Links">
        <LinkList className="flex gap-4">
          <ExternalLink href="https://adapt.works">Site</ExternalLink>
        </LinkList>
      </ProjectSection>

      <ProjectSection label="Contato">
        <Prose>
          <p>
            Entrei pela tela e, observando quem sabia mais do que eu, fui parar
            no backend. Se o seu time tem gente boa pra ensinar e problema bom
            pra resolver, me chama.
          </p>
          <div>
            <ContactDialog />
          </div>
        </Prose>
      </ProjectSection>
    </ProjectPage>
  );
}
