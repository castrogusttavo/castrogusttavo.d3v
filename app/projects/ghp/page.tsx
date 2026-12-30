import type { Metadata } from "next";
import { Suspense } from "react";
import { CodeBlock } from "@/components/code-block";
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
  title: "GHP: templates no estilo PHP compilados para Go",
  description:
    "Framework em Go que compila templates no estilo PHP em handlers HTTP.",
  path: "/projects/ghp",
  ownImage: true,
});

const REPO = "GHP-GoLang-Framework/ghp";

const highlights = [
  {
    title: "Go dentro do HTML",
    description:
      "Uma página .ghp mistura HTML com código Go, com condicionais, switch e loops.",
  },
  {
    title: "Compilado, não interpretado",
    description:
      "Cada página vira um handler net/http compilado junto com a aplicação.",
  },
  {
    title: "Rota pelo arquivo",
    description:
      "pages/blog/[slug].ghp vira /blog/{slug}, sem configurar rota.",
  },
  {
    title: "Erro na linha certa",
    description:
      "Compilador, stack trace e debugger apontam para o arquivo .ghp.",
  },
  {
    title: "Editores",
    description:
      "VS Code, Zed, tree-sitter e um language server para Neovim, Helix e Emacs.",
  },
  {
    title: "Instalação",
    description: "Binários nas releases, imagem Docker e pacote no AUR.",
  },
];

const setup = `git clone https://github.com/GHP-GoLang-Framework/ghp.git
cd ghp
make setup
make test
make build`;

export default function GhpPage() {
  return (
    <ProjectPage>
      <PageJsonLd
        name="GHP"
        path="/projects/ghp"
        entity={{
          "@type": "SoftwareSourceCode",
          name: "GHP",
          description:
            "Framework que compila arquivos .ghp em handlers HTTP escritos em Go.",
          codeRepository: "https://github.com/GHP-GoLang-Framework/ghp",
          programmingLanguage: "Go",
          contributor: { "@id": PERSON_ID },
        }}
      />
      <ProjectHeader>
        <div>
          <ProjectTitle>GHP</ProjectTitle>
          <ProjectLead>
            Templates no estilo PHP, compilados para Go de verdade.
          </ProjectLead>
        </div>
        <ProjectAction href="https://github.com/GHP-GoLang-Framework/ghp">
          Ver no GitHub
        </ProjectAction>
      </ProjectHeader>

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            O GHP, Golang Hyper Processor, é um framework que compila arquivos
            .ghp em handlers HTTP escritos em Go.
          </p>
          <p>
            Você escreve a página como em PHP, com HTML e código no mesmo
            arquivo, mas não tem um motor de template rodando em produção: o que
            sobe é Go compilado.
          </p>
          <p>
            É um projeto open-source feito em equipe, ainda em desenvolvimento.
            Os Feitos abaixo são a minha parte.
          </p>
        </Prose>
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            Coloquei o compilador de pé, com parser, árvore de nós e geração de
            Go, entregando condicionais, switch, loops, imports e roteamento por
            arquivo em PRs separados.
          </Step>
          <Step>
            Fiz erros de compilação, stack traces e breakpoints apontarem para o
            arquivo .ghp, emitindo diretivas {"//line"} no código gerado e
            criando o ghp build --debug.
          </Step>
          <Step>
            Automatizei a publicação de versões, com tag e release CalVer a cada
            merge verde na main e binários para várias plataformas.
          </Step>
          <Step>
            Levei o realce de sintaxe do .ghp para o VS Code, com gramática,
            snippets e testes de escopo.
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

      <ProjectSection label="Rodar local">
        <CodeBlock code={setup} />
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
          <Detail label="Período">Ago 2026 – atual</Detail>
          <Detail label="Cargo">Contribuidor</Detail>
          <Detail label="Stack">Go e net/http</Detail>
          <Detail label="Licença">MIT</Detail>
        </DetailList>
      </ProjectSection>

      <ProjectSection label="Links">
        <LinkList className="flex gap-4">
          <ExternalLink href="https://github.com/GHP-GoLang-Framework/ghp">
            GitHub
          </ExternalLink>
          <ExternalLink href="https://github.com/GHP-GoLang-Framework/ghp/blob/main/docs/template.ghp">
            Sintaxe
          </ExternalLink>
          <ExternalLink href="https://github.com/GHP-GoLang-Framework/ghp/releases">
            Releases
          </ExternalLink>
        </LinkList>
      </ProjectSection>
    </ProjectPage>
  );
}
