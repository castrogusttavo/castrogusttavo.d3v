import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/callout";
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
      lead="Na página de detalhes da certificação, o usuário desistia: não achava nem entendia as informações."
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

      <WorkSection title="A página onde o usuário desistia">
        <p>
          Quem chegava na página de detalhes da certificação desistia ali. As
          informações eram confusas de achar e de entender.
        </p>
        <p>
          Eu mexi na plataforma inteira: as páginas web, o checkout, o contato e
          o que mais aparecia no caminho. Junto do QA, mapeamos os erros visuais
          e de processo.
        </p>
        <GraphStat
          title="O RESULTADO"
          items={[
            {
              value: "+19%",
              label: "nas vendas",
              hint: "nos últimos 3 meses, contra o mesmo período do ano anterior",
              accent: true,
            },
          ]}
        />
        <p>Contribuí para esse número.</p>
      </WorkSection>

      <WorkSection title="O desconto que o pagamento nem sempre aceitava">
        <p>O pagamento nem sempre aceitava os descontos.</p>
        <p>
          Por dentro, o problema era maior que o pagamento. Algumas APIs
          internas não seguiam um padrão nas respostas e tinham regras de
          negócio inconsistentes. Elas não conversavam entre si do jeito
          esperado, e isso virava conflito direto.
        </p>
        <GraphSpec
          title="QUEM CUIDOU DE QUÊ"
          rows={[
            { label: "QA", value: "erros visuais e de processo" },
            { label: "Sênior", value: "erros internos de código" },
            {
              label: "Eu",
              value: "componentes em .NET Framework, Razor e MVVM",
              accent: true,
            },
          ]}
        />
        <p>Reconstruí os componentes e as inconsistências acabaram.</p>
      </WorkSection>

      <WorkSection title="De frontend pra backend, ali dentro">
        <p>
          Entrei no Adaptworks como frontend. A migração pro backend começou ali
          dentro mesmo. Hoje eu cuido do backend inteiro no{" "}
          <Link
            href="/works/stratus"
            className="text-foreground font-medium no-underline hover:underline"
          >
            Stratus
          </Link>
          .
        </p>
      </WorkSection>

      <WorkSection title="SEO e performance">
        <p>
          O site institucional ganhou posicionamento orgânico com HTML semântico
          e ajustes de runtime, além de otimizações de SEO e performance.
        </p>
        <Callout type="warning" title="MEDIÇÃO DE HOJE">
          Feita em 04/12/2026, depois da minha saída. Mostra o estado atual da
          plataforma, não o resultado isolado do meu trabalho. O relatório
          avisou que o carregamento foi lento e os resultados podem estar
          incompletos.
        </Callout>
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
      </WorkSection>

      <WorkSection title="Vamos conversar">
        <p>
          Se você quer falar sobre como eu penso backend, é só chamar:{" "}
          <a
            href="mailto:castrogusttavo.dev@gmail.com"
            className="text-foreground font-medium no-underline hover:underline"
          >
            castrogusttavo.dev@gmail.com
          </a>
          .
        </p>
      </WorkSection>
    </WorkPage>
  );
}
