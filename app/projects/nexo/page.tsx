import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/callout";
import { GraphCheck } from "@/components/graph-check";
import { GraphCompare } from "@/components/graph-compare";
import { GraphStat } from "@/components/graph-stat";
import { GraphTimeline } from "@/components/graph-timeline";
import { Terminal } from "@/components/terminal";
import { WorkCarousel } from "@/components/work-carousel";
import { WorkPage, WorkSection } from "@/components/work-page";
import { WorkToc } from "@/components/work-toc";

export const metadata: Metadata = {
  title: "Nexo",
  description:
    "Gestão de projetos e conhecimento para times e agentes de IA, construída e operada por uma pessoa só. Cinco incidentes reais de produção e o que cada um virou em teste, alarme e decisão.",
  alternates: { canonical: "/projects/nexo" },
};

const link = "text-foreground font-medium no-underline hover:underline";

const chapters = [
  { id: "o-que-e", title: "O que é o Nexo" },
  { id: "exclusao-de-conta", title: "O botão que não excluía nada" },
  { id: "csp", title: "Seis meses sem proteção nenhuma" },
  { id: "redirect", title: "O redirect que não protegia" },
  { id: "menores", title: "Outros dois tombos" },
  { id: "de-pe", title: "O que ficou de pé" },
];

export default function NexoPage() {
  return (
    <WorkPage
      title="Nexo"
      lead="O botão de excluir conta do Nexo não funcionava para quem já tinha criado qualquer coisa. Eu só descobri lendo um erro em produção."
      meta={[
        { label: "Tipo", value: "Produto SaaS, projeto próprio" },
        { label: "Ano", value: "2026" },
        {
          label: "Escala",
          value: "1.614 commits, 132 releases, 8 ADRs, 5 postmortems",
        },
        {
          label: "Stack",
          value:
            "Next.js, React, TypeScript, Prisma, PostgreSQL, Redis, BullMQ",
        },
        {
          label: "Link",
          value: "nexopm.com",
          href: "https://nexopm.com",
        },
        {
          label: "Código",
          value: "github.com/castrogusttavo/nexo",
          href: "https://github.com/castrogusttavo/nexo",
        },
      ]}
    >
      <WorkToc items={chapters} />

      <WorkSection id="o-que-e" title="O que é o Nexo">
        <p>
          O Nexo é uma plataforma de gestão de projetos e conhecimento para
          times e agentes de IA: issues, ciclos, wiki e documentação no mesmo
          lugar. Eu construo e opero tudo sozinho, do banco ao deploy.
        </p>
        <p>
          Ainda não tem cliente. Por isso nenhum dos incidentes abaixo afetou
          alguém de verdade. Mas todos aconteceram em produção, e é o que
          importa aqui: o que quebrou, por quê, e o que eu mudei pra não
          acontecer de novo.
        </p>
        <WorkCarousel
          label="Telas do Nexo"
          slides={[
            {
              src: "/projects/nexo/home.webp",
              title: "Página inicial",
              alt: "Página inicial do Nexo, com o título Gestão de projetos e conhecimento para equipes humanas e agentes de IA",
              width: 1600,
              height: 1000,
            },
            {
              src: "/projects/nexo/quadro-de-issues.webp",
              title: "Quadro de issues",
              alt: "Quadro de issues do Nexo com colunas Backlog, To do, Em progresso e Em revisão",
              width: 1600,
              height: 800,
            },
          ]}
        />
      </WorkSection>

      <WorkSection id="exclusao-de-conta" title="O botão que não excluía nada">
        <p>
          Quando foi a última vez que você testou se o &quot;excluir conta&quot;
          exclui? Eu tinha feito a funcionalidade com carência de 30 dias, por
          causa da LGPD.
        </p>
        <p>Num dia eu li o erro em produção, no Sentry ou no Axiom:</p>
        <Terminal title="PRODUÇÃO">
          {`violates foreign key constraint activities_actor_id_fkey`}
        </Terminal>
        <p>
          Doze relações com o usuário não diziam o que fazer quando ele fosse
          apagado. O Postgres então recusava. O job de exclusão falhava, o
          BullMQ tentava três vezes, desistia, e ninguém era avisado.
        </p>
        <GraphStat
          title="POR QUE NINGUÉM VIU"
          items={[
            {
              value: 12,
              label: "relações sem onDelete",
              hint: "apagar quem já criou algo violava a chave",
              accent: true,
            },
            {
              value: 3,
              label: "tentativas e desiste",
              hint: "sem alarme: fila que sempre falha parece fila parada",
            },
            {
              value: "7 dias",
              label: "até a evidência sumir",
              hint: "o conjunto de jobs falhos é limpo depois disso",
            },
          ]}
        />
        <p>
          Os testes passavam porque os dados de teste não tinham nenhum conteúdo
          escrito por ninguém. Sem relação, sem erro.
        </p>
        <GraphTimeline
          title="DA FUNCIONALIDADE AO ALARME"
          events={[
            {
              date: "18/05",
              label: "A exclusão de conta entra no código",
              note: "Vai pra produção quando o CD fica verde.",
            },
            {
              date: "20/09",
              label: "Autoria passa a aceitar vazio",
              note: "O conteúdo fica, a pessoa sai. A tela mostra “Usuário removido”.",
              state: "done",
            },
            {
              date: "21/09",
              label: "Job que desiste agora faz barulho",
              note: "Um erro por job esgotado, sem repetir o aviso.",
              state: "done",
            },
            {
              date: "22/09",
              label: "O alarme chega no meu Slack",
              state: "done",
            },
          ]}
        />
        <p>
          Foram mais de quatro meses entre a funcionalidade e a correção. O que
          eu mais aprendi: um retry sem alarme transforma erro em silêncio.
        </p>
      </WorkSection>

      <WorkSection id="csp" title="Seis meses sem proteção nenhuma">
        <p>
          Eu estava montando uma suíte de testes que roda num navegador de
          verdade, contra o build que vai pra produção. Foi ali que apareceu: o
          site não mandava Content-Security-Policy nenhuma.
        </p>
        <p>
          O arquivo que cuida disso, o <code>proxy.ts</code>, estava listado no{" "}
          <code>.dockerignore</code>. O nome parecia de ferramenta de
          desenvolvimento, e eu o coloquei lá em março pra deixar a imagem
          menor. O build nunca reclamou, porque arquivo faltando no contexto do
          Docker não dá erro.
        </p>
        <GraphCompare
          title="O QUE A PRODUÇÃO ENVIAVA"
          columns={["Antes", "Depois"]}
          rows={[
            { label: "Content-Security-Policy", values: [false, true] },
            { label: "HSTS pelo app", values: [false, true] },
            { label: "Bloqueio de anônimo na borda", values: [false, true] },
          ]}
        />
        <p>
          Antes da correção, uma URL privada respondia 200 para um visitante
          anônimo, em vez de mandar pro login. A tela em si tinha uma segunda
          proteção, então não sei dizer quanto ele chegava a ler. Nenhum teste
          ou log meu mede isso.
        </p>
        <p>
          Só que colocar o arquivo de volta não bastava. A política que ele
          carregava bloqueava os scripts da página pré-renderizada: no Chromium
          contra o build final, 27 scripts bloqueados e nada interativo. O
          primeiro defeito escondia o segundo.
        </p>
        <GraphStat
          items={[
            {
              value: "~6 meses",
              label: "sem proxy.ts",
              hint: "de 15/03 a 20/09, pelas datas dos commits",
              accent: true,
            },
            {
              value: 27,
              label: "scripts bloqueados",
              hint: "pela política antiga, no teste de navegador",
            },
          ]}
        />
        <p>
          Hoje existe um teste que falha, citando o nome do arquivo, se o{" "}
          <code>.dockerignore</code> tirar algo de que o servidor precisa. E a
          suíte de navegador roda sempre contra o build real, com a política
          ligada.
        </p>
      </WorkSection>

      <WorkSection id="redirect" title="O redirect que não protegia">
        <p>
          Eu protegia o acesso ao workspace com um redirect no layout. Se você
          não estava logado, ou não tinha aceitado os termos, o layout mandava
          você embora. Parece certo, né?
        </p>
        <p>
          Não é. No App Router, os layouts do mesmo caminho renderizam em
          paralelo. O redirect de um não cancela o que os outros já começaram a
          ler, e isso pode ir parar na resposta.
        </p>
        <Callout type="warning" title="O QUE VAZOU">
          Ids de workspace e de usuário, no payload da página, para um membro
          que ainda não tinha aceitado os termos. Pelo que o commit mostra, não
          vazou conteúdo nem outros dados.
        </Callout>
        <p>
          A correção foi mover a checagem para onde o dado é lido. Hoje toda
          página que lê dados de usuário ou de workspace passa por uma camada de
          acesso a dados, que confere sessão, termos e vínculo ali, do lado do
          dado. Ela não depende mais do enquadramento da página.
        </p>
        <p>
          Dois detalhes que valem mais que a correção. O teste novo acessa cada
          página privada de fora, como anônimo, como estranho e como membro sem
          termos. E, escrevendo ele, descobri que o meu auxiliar de teste
          enviava o cookie errado: a checagem por cookie nunca tinha sido
          exercitada de verdade. Teste que não manda o cookie real testa outro
          sistema.
        </p>
      </WorkSection>

      <WorkSection id="menores" title="Outros dois tombos">
        <p>
          <strong className="text-foreground">
            O IP que o cliente escolhia.
          </strong>{" "}
          Atrás do nginx, a biblioteca de login lia o cabeçalho{" "}
          <code>X-Forwarded-For</code>. O nginx acrescenta o endereço do cliente
          ao que o cliente já mandou. Resultado: quem mandava o cabeçalho caía
          num balde único de limite de tentativas, que aceitava só 3 logins a
          cada 10 segundos para todo mundo. E o cliente também podia escolher o
          endereço que ficava gravado nos registros de consentimento, que são
          prova de LGPD. Agora leio o endereço pela direita, até o primeiro
          salto em que não confio.
        </p>
        <p>
          <strong className="text-foreground">A imagem que sumiu.</strong> Um
          dia o CI quebrou sem eu mudar nada. A MinIO tinha arquivado o
          repositório e retirado as imagens públicas. A produção só continuava
          de pé porque tinha a imagem antiga no cache local, e qualquer
          recriação daquele contêiner teria falhado. Troquei por um fork
          mantido, fixado numa versão, e migrei a produção um dia depois. Essa
          história aparece também no case da{" "}
          <Link className={link} href="/works/stratus">
            Stratus
          </Link>
          .
        </p>
      </WorkSection>

      <WorkSection id="de-pe" title="O que ficou de pé">
        <p>
          Cada incidente virou uma trava. A ideia é simples: se eu errei uma
          vez, o erro tem que quebrar um teste ou tocar um alarme, nunca
          depender de eu lembrar.
        </p>
        <GraphCheck
          title="TRAVAS QUE CRIEI"
          items={[
            {
              label: "Teste que lê o .dockerignore",
              done: true,
              note: "falha se tirar algo de que o servidor precisa",
            },
            {
              label: "Suíte de navegador contra o build real",
              done: true,
              note: "com a política de segurança ligada",
            },
            {
              label: "Teste de acesso de fora",
              done: true,
              note: "anônimo, estranho e membro sem termos",
            },
            {
              label: "Dados de teste com relações reais",
              done: true,
              note: "usuário que lidera projeto e escreveu issue, comentário e página",
            },
            {
              label: "Alarme de job que desiste, no Slack",
              done: true,
              note: "com deduplicação, pra avisar uma vez só",
            },
            {
              label: "Imagens fixadas por versão",
              done: true,
              note: "nunca latest",
            },
          ]}
        />
        <p>
          Além disso, o Sentry monitora a aplicação e os alarmes vão direto pro
          meu Slack. Também passei a medir a cobertura de testes fora da camada
          de código puro: serviços, repositórios, mapeadores e rotas.
        </p>
      </WorkSection>

      <WorkSection title="O que eu levo disso">
        <p>
          O Nexo é o projeto em que mais estou aprendendo backend,
          infraestrutura, observabilidade, arquitetura e engenharia. Não é um
          projeto de escola. É um software completo, com os problemas de um
          software completo.
        </p>
        <p>
          Se você quer conversar sobre isso, ou sobre como eu transformo um
          incidente em trava, é só chamar:{" "}
          <a className={link} href="mailto:castrogusttavo.dev@gmail.com">
            castrogusttavo.dev@gmail.com
          </a>
          . O código e todos os postmortems estão no{" "}
          <a
            className={link}
            href="https://github.com/castrogusttavo/nexo"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          .
        </p>
      </WorkSection>
    </WorkPage>
  );
}
