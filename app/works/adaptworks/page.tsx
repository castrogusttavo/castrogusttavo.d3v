import type { Metadata } from "next";
import { GraphSpec } from "@/components/graph-spec";
import { GraphStat } from "@/components/graph-stat";
import { WorkCarousel } from "@/components/work-carousel";
import { WorkPage, WorkSection } from "@/components/work-page";

export const metadata: Metadata = {
  title: "Adaptworks",
  description:
    "Plataforma de uma consultoria de treinamentos Lean-Agile (SAFe) com 7.000+ usuários diários, durante o rebranding e a transformação digital da empresa.",
  alternates: { canonical: "/works/adaptworks" },
};

export default function AdaptworksPage() {
  return (
    <WorkPage
      title="Adaptworks"
      lead="Plataforma de uma consultoria de treinamentos e transformação Lean-Agile (SAFe), com 7.000+ usuários diários, durante o rebranding e a transformação digital da empresa."
      meta={[
        { label: "Empresa", value: "Adaptworks" },
        { label: "Cargo", value: "Programador Frontend" },
        { label: "Período", value: "Jan 2024 – Dez 2024" },
        { label: "Escala", value: "7.000+ usuários diários" },
        {
          label: "Stack",
          value: "JavaScript, .NET Framework, ASP.NET Razor",
        },
        {
          label: "Link",
          value: "adapt.works",
          href: "https://adapt.works",
          previewImage: "/adaptworks-preview.webp",
        },
      ]}
    >
      <WorkCarousel
        label="Site da Adaptworks"
        priority
        slides={[
          {
            src: "/works/adaptworks/home.webp",
            title: "Página inicial",
            alt: "Página inicial do site da Adaptworks, com o título Pratique SAFe com quem mais entende do assunto no Brasil",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/home-diferenciais.webp",
            title: "Diferenciais",
            alt: "Faixa de diferenciais da Adaptworks: pioneira em SAFe no Brasil desde 2013, mais de 8.000 profissionais treinados e único parceiro Government Select",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/sobre-historia.webp",
            title: "Nossa história",
            alt: "Linha do tempo da Adaptworks em forma de montanha, de 2009 a 2024",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/treinamentos-catalogo.webp",
            title: "Catálogo de treinamentos",
            alt: "Catálogo de treinamentos SAFe do site da Adaptworks, com selos, carga horária e botão Saiba mais",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/curso-leading-safe.webp",
            title: "Página de curso",
            alt: "Página do curso Leading SAFe, com os motivos para fazer, o que se aprende e os tópicos",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/implementacao-roadmap.webp",
            title: "Roadmap de implementação",
            alt: "Seção de Implementação SAFe com o diagrama do roadmap e a chamada para iniciar a jornada",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/implementacao-resultados.webp",
            title: "Resultados esperados",
            alt: "Gráfico de resultados da implementação SAFe: produtividade, qualidade, engajamento e time-to-market",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/adaptworks/implementacao-servicos.webp",
            title: "Serviços de implementação",
            alt: "Seis cards de serviços de implementação, como assessment, workshops e centro de excelência",
            width: 1600,
            height: 1000,
          },
        ]}
      />

      <GraphStat
        title="RESULTADOS"
        items={[
          {
            value: "+19%",
            label: "nas vendas",
            hint: "com fluxos de conversão reformulados",
            accent: true,
          },
          {
            value: "7.000+",
            label: "usuários diários",
            hint: "na plataforma",
          },
        ]}
      />

      <WorkSection title="Conversão">
        <p>
          Reformulei os fluxos críticos de conversão do site e da plataforma e
          contribuí para um aumento de 19% nas vendas.
        </p>
      </WorkSection>

      <WorkSection title="Experiência">
        <p>
          Apliquei práticas de UI/UX e otimizei os fluxos principais, reduzindo
          o atrito nas jornadas mais usadas da plataforma.
        </p>
      </WorkSection>

      <WorkSection title="SEO e performance">
        <p>
          O site institucional ganhou posicionamento orgânico com HTML semântico
          e ajustes de runtime, além de otimizações de SEO e performance.
        </p>
        <GraphStat
          title="LIGHTHOUSE · DESKTOP"
          items={[
            {
              value: "92",
              label: "SEO",
              accent: true,
            },
            { value: "93", label: "acessibilidade" },
            { value: "73", label: "boas práticas" },
            { value: "62", label: "desempenho" },
          ]}
        />
        <p>
          Medição do site de hoje, feita em 04/12/2026, depois da minha saída.
          Mostra o estado atual da plataforma, não o resultado isolado do meu
          trabalho. O relatório avisou que o carregamento foi lento e os
          resultados podem estar incompletos.
        </p>
      </WorkSection>

      <WorkSection title="Integrações">
        <p>
          Integrações com APIs de terceiros se comportavam de forma
          inconsistente. Reconstruí os componentes em .NET Framework, Razor e
          MVVM e eliminei essas inconsistências.
        </p>
      </WorkSection>

      <GraphSpec
        title="STACK"
        rows={[
          { label: "Front-end", value: "JavaScript" },
          { label: "Back-end", value: ".NET Framework" },
          { label: "Views", value: "ASP.NET Razor, MVVM" },
        ]}
      />
    </WorkPage>
  );
}
