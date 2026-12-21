import type { Metadata } from "next";
import { Callout } from "@/components/callout";
import { ContactDialog } from "@/components/contact-dialog";
import { Decision } from "@/components/decision";
import { GraphSlope } from "@/components/graph-slope";
import { GraphSpec } from "@/components/graph-spec";
import { GraphTree } from "@/components/graph-tree";
import { LpaPlayground } from "@/components/lpa-playground";
import { Terminal } from "@/components/terminal";
import { WorkPage, WorkSection } from "@/components/work-page";

export const metadata: Metadata = {
  title: "LPA2v-AppSec",
  description:
    "Um cluster de neurônios paraconsistentes para triar achados de SAST, SCA e DAST: de 559 achados reais, o limiar simples tratou todos como alerta e 382 eram falsos.",
  alternates: { canonical: "/projects/lpa2v-appsec" },
};

export default function Lpa2vAppsecPage() {
  return (
    <WorkPage
      title="LPA2v-AppSec"
      lead="Rodei três scanners em cinco aplicações e juntei 559 achados. Um limiar simples tratou todos como alerta, e 382 eram falsos."
      meta={[
        { label: "Tipo", value: "Simulador open-source" },
        { label: "Ano", value: "2026" },
        {
          label: "Escala",
          value: "559 achados reais, 5 aplicações, 12 cenários",
        },
        { label: "Stack", value: "TypeScript, Python" },
        {
          label: "Link",
          value: "github.com/castrogusttavo/lpa2v-appsec",
          href: "https://github.com/castrogusttavo/lpa2v-appsec",
        },
      ]}
    >
      <WorkSection title="Quando dois scanners discordam">
        <p>
          O SAST disse que faltava autenticação num endpoint. O DAST tentou
          explorar de verdade, e um WAF barrou. Qual dos dois está certo?
        </p>
        <p>
          A lógica clássica te obriga a escolher: é vulnerável ou não é. Quem
          escolhe joga fora metade da evidência.
        </p>
        <p>
          Pense em duas testemunhas que se contradizem. Um bom juiz não tira a
          média do que elas disseram. Ele registra que há contradição e manda
          investigar.
        </p>
        <p>
          A lógica paraconsistente faz isso. Em vez de um veredito só, cada
          fonte dá dois números: quanto a evidência favorece a vulnerabilidade
          (μ) e quanto ela contradiz (λ). Os dois podem ser altos ao mesmo
          tempo.
        </p>
        <GraphSpec
          title="AS DUAS MEDIDAS"
          rows={[
            {
              label: "Certeza",
              value: "μ − λ: pende pra real ou pra falso",
            },
            {
              label: "Contradição",
              value: "μ + λ − 1: as duas evidências são fortes juntas",
              accent: true,
            },
          ]}
        />
        <p>
          Um exemplo: μ = 0,8 e λ = 0,7. A certeza é 0,1, quase um empate. Mas a
          contradição é 0,5. Não é empate. É conflito.
        </p>
      </WorkSection>

      <WorkSection title="Como o cluster decide">
        <p>
          Cada fonte de evidência tem um neurônio: SAST, SCA, DAST, contexto de
          código e contexto operacional. Um neurônio mestre junta todos e decide
          a classe: normal, atenção, degradação, crítico ou inconsistente.
        </p>
        <GraphTree
          title="CLUSTER"
          nodes={[
            {
              label: "Sinal bruto",
              children: [
                {
                  label: "Neurônios de domínio",
                  meta: "SAST, SCA, DAST, contexto de código, contexto operacional",
                  children: [
                    {
                      label: "Neurônio mestre",
                      meta: "duas agregações",
                      accent: true,
                      children: [
                        {
                          label: "Média ponderada",
                          meta: "define a severidade",
                        },
                        {
                          label: "Extremos dos detectores",
                          meta: "define se é inconsistente",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ]}
        />
        <p>
          Por fim, uma janela de persistência de 3 scans segura o alarme: um
          pico isolado ou um scanner instável não dispara um alerta crítico
          sozinho.
        </p>
      </WorkSection>

      <WorkSection title="O erro que virou design">
        <p>
          Minha primeira ideia foi simples: uma média ponderada de μ e de λ
          entre todos os domínios. Funcionou pra severidade. Pra contradição,
          não.
        </p>
        <p>
          Os domínios neutros puxam a média pro meio. O SAST gritando "sim" e o
          DAST gritando "não" viravam um valor morno, e a contradição nunca
          disparava. Era o oposto do que a lógica paraconsistente promete.
        </p>
        <p>
          A correção foram duas agregações. A média continua ranqueando a
          severidade. A contradição olha os extremos: o maior μ e o maior λ
          entre SAST, SCA e DAST, mesmo que venham de detectores diferentes.
        </p>
        <Decision
          title="AGREGAÇÃO"
          status="adotado"
          options={[
            {
              label: "Duas agregações",
              reason:
                "média pra severidade, extremos pra contradição: o conflito não se dilui",
              state: "chosen",
            },
            {
              label: "Uma média só",
              reason: "a contradição some no meio dos domínios neutros",
              state: "rejected",
            },
          ]}
        />
        <p>
          Teste você mesmo. Comece pelo <code>waf-shield</code> e compare as
          duas respostas:
        </p>
        <LpaPlayground />
        <p>
          O contexto de código e de operação ficou fora do cálculo de
          contradição de propósito. Uma janela de pentest autorizada não é uma
          opinião sobre a vulnerabilidade: é o motivo de o achado existir. Nesse
          caso o certo é baixar a severidade, e não abrir um caso pra revisão
          humana.
        </p>
      </WorkSection>

      <WorkSection title="O que não funcionou">
        <p>
          Montei 12 cenários sintéticos, de um scanner instável a uma execução
          remota de código confirmada. O simulador sabe a resposta certa de cada
          um, e os três mecanismos não.
        </p>
        <GraphSlope
          title="LIMIAR SIMPLES → CLUSTER · SIMULAÇÃO"
          fromLabel="limiar"
          toLabel="cluster"
          items={[
            { label: "falsos positivos", from: 2493, to: 0 },
            { label: "recall (%)", from: 86.8, to: 65.6 },
          ]}
        />
        <p>
          Zero falso positivo. Mas o recall caiu de 86,8% para 65,6%. É o preço
          de exigir corroboração: o cluster demora mais pra escalar quando só um
          domínio carrega a evidência.
        </p>
        <Callout type="warning" title="NÃO RECALIBREI">
          No cenário <code>secret-sprawl</code>, o cluster ficou uns 4 ticks
          atrás do limiar simples. Eu poderia ter recalibrado até funcionar. Não
          fiz. O objetivo do repositório é permitir que outra pessoa valide, e
          não vender um resultado.
        </Callout>
        <p>
          Já os 300 eventos do <code>waf-shield</code> foram corretamente
          roteados pra "inconsistente". Limiar e regras não têm como expressar
          isso.
        </p>
      </WorkSection>

      <WorkSection title="Com dado real">
        <p>
          Simulação é conveniente demais. Então rodei Semgrep, Snyk e ZAP em
          cinco aplicações: dois SaaS de gestão de projetos, dois grandes
          projetos open-source e um portfólio pessoal. Depois de deduplicar o
          SCA, sobraram 559 achados.
        </p>
        <p>
          Os achados foram rotulados por revisão humana assistida por IA, e não
          pela severidade que as próprias ferramentas informam. Usar a
          severidade delas seria circular. O cluster rodou sem recalibrar nada:
          mesmos pesos, mesmos limiares.
        </p>
        <GraphSlope
          title="LIMIAR SIMPLES → CLUSTER · DADOS REAIS"
          fromLabel="limiar"
          toLabel="cluster"
          items={[
            { label: "alertas", from: 559, to: 152 },
            { label: "precisão (%)", from: 31.66, to: 86.84 },
            { label: "recall (%)", from: 100, to: 74.58 },
          ]}
        />
        <Callout type="note" title="O PONTO FRACO">
          Em um dos cinco repositórios o recall foi de 33,33%: perdi 8 de 12
          positivos reais. O padrão é um achado de severidade moderada vindo de
          um domínio só, bem na fronteira do classificador. Um achado com CVSS
          7,0 ficou com certeza 0,14 contra um limiar de 0,15. A rotulagem
          também não teve o mesmo rigor nos cinco repositórios, e isso está
          declarado.
        </Callout>
      </WorkSection>

      <WorkSection title="Reproduza">
        <p>
          O simulador é open-source. Com a mesma semente, qualquer pessoa chega
          nos mesmos números.
        </p>
        <Terminal title="SHELL">
          {`$ pnpm install
$ pnpm sim
# seed 42: 12 cenários, 206 ativos, 3005 eventos
$ pnpm test`}
        </Terminal>
        <p>
          Os limites estão no repositório e eu repito aqui: os dados do
          simulador são sintéticos, os pesos e limiares foram calibrados à mão,
          e 559 achados é uma amostra pequena. O próximo passo é calibrar a
          partir dos achados rotulados.
        </p>
        <p>
          O artigo correspondente será publicado pela minha universidade.
          Enquanto isso, o código está{" "}
          <a
            href="https://github.com/castrogusttavo/lpa2v-appsec"
            className="text-foreground font-medium no-underline hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            no GitHub
          </a>
          . Se você quer conversar sobre isso, é só chamar:{" "}
          <ContactDialog
            label="contato@castrogusttavo.com.br"
            linkClassName="text-foreground font-medium no-underline hover:underline"
          />
          .
        </p>
      </WorkSection>
    </WorkPage>
  );
}
