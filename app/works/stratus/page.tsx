import type { Metadata } from "next";
import { Decision } from "@/components/decision";
import { GraphFlow } from "@/components/graph-flow";
import { GraphSpec } from "@/components/graph-spec";
import { GraphStat } from "@/components/graph-stat";
import { WorkCarousel } from "@/components/work-carousel";
import { WorkPage, WorkSection } from "@/components/work-page";

export const metadata: Metadata = {
  title: "Stratus",
  description:
    "Como construí, como único engenheiro, uma plataforma SaaS multi-tenant de ServiceDesk, CRM e WhatsApp Business com IA, usada por 1000+ usuários em 12 empresas.",
  alternates: { canonical: "/works/stratus" },
};

export default function StratusPage() {
  return (
    <WorkPage
      title="Stratus"
      lead="Plataforma SaaS multi-tenant de ServiceDesk, CRM e WhatsApp Business com IA, usada por 1000+ usuários em 12 empresas, com um único engenheiro no produto."
      meta={[
        { label: "Empresa", value: "Stratus" },
        { label: "Cargo", value: "Engenheiro Backend" },
        { label: "Período", value: "Fev 2025 – atual" },
        { label: "Escala", value: "1000+ usuários em 12 empresas" },
        {
          label: "Stack",
          value: "TypeScript, Node.js, Next.js, PostgreSQL, Redis, BullMQ",
        },
        {
          label: "Link",
          value: "stratustelecom.com.br",
          href: "https://stratustelecom.com.br",
          previewFrom: "https://homologacao.stratustelecom.com.br",
        },
      ]}
    >
      <WorkCarousel
        label="Produto Steel"
        priority
        slides={[
          {
            src: "/works/stratus/incidente-maior.webp",
            title: "Incidentes maiores",
            alt: "Tela de incidente maior no ServiceDesk, com atualizações públicas, impacto e chamados vinculados",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/painel-vendas-tv.webp",
            title: "Painel de vendas",
            alt: "Modo TV do CRM com pipeline ponderado por etapa, previsão do mês e propostas aguardando",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/whatsapp-respostas-rapidas.webp",
            title: "Respostas rápidas no WhatsApp",
            alt: "Editor de mensagem rápida do WhatsApp com prévia e ações automáticas ao clicar em um botão",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/steel-ai-fontes.webp",
            title: "Steel AI com fontes",
            alt: "Steel AI respondendo uma dúvida de TI com passo a passo e a página da Wiki como fonte",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/ia-protecao-dados.webp",
            title: "Proteção de dados na IA",
            alt: "Configurações de proteção da IA: mascaramento de dados pessoais, conteúdo de terceiros e limites de resposta",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/pabx-gravacao.webp",
            title: "Gravação de ligações",
            alt: "Configuração de gravação de ligações do PABX, com aviso, retenção em dias e transcrição pelo Steel AI",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/editor-email.webp",
            title: "Editor visual de e-mail",
            alt: "Editor de e-mail em canvas com biblioteca de componentes, bloco de cupom e propriedades à direita",
            width: 1600,
            height: 1000,
          },
          {
            src: "/works/stratus/mcp-claude.webp",
            title: "Steel no assistente de IA",
            alt: "Terminal com o Claude consultando a fila do ServiceDesk pelo conector MCP do Steel e sugerindo prioridades",
            width: 1600,
            height: 1000,
          },
        ]}
      />

      <GraphStat
        title="RESULTADOS"
        items={[
          {
            value: "−92%",
            label: "tokens por pergunta da IA",
            hint: "de ~14,7 mil para 1,1–3,6 mil",
            accent: true,
          },
          {
            value: "−88%",
            label: "tempo médio de busca",
            hint: "de 5–7 s para ~700 ms",
          },
          {
            value: "98%",
            label: "cobertura de testes",
            hint: "de 0%",
          },
          {
            value: "133",
            label: "releases automatizados",
            hint: "em 14 semanas",
          },
        ]}
      />

      <WorkSection title="Arquitetura em camadas">
        <p>
          Toda requisição segue rota, service e repository. A rota só valida a
          entrada; regras de negócio e autorização ficam no service; o
          repository só acessa dados. Nenhuma camada lança exceção: todas
          devolvem um tipo Result, e o erro de domínio vira resposta HTTP em um
          único lugar.
        </p>
        <GraphFlow
          title="CAMADAS"
          rows={[
            {
              nodes: [
                { label: "Rota" },
                { label: "Service", tone: "accent" },
                { label: "Repository" },
              ],
            },
            {
              nodes: [
                { label: "Result, sem exceções", tone: "muted" },
                { label: "PostgreSQL" },
              ],
            },
          ]}
        />
        <p>
          O app roda em réplicas idênticas e sem estado local: sessão no
          PostgreSQL, rate limit e filas no Redis. Jobs em segundo plano rodam
          em um processo worker separado, da mesma imagem.
        </p>
        <GraphFlow
          title="PROCESSOS"
          rows={[
            {
              nodes: [
                { label: "App (réplicas)" },
                { label: "Fila (Redis)", tone: "accent" },
                { label: "Worker" },
              ],
            },
          ]}
        />
      </WorkSection>

      <WorkSection title="IA que cabe na cota">
        <p>
          Clientes esgotavam a cota mensal de IA em uma ou duas perguntas. Com
          seleção dinâmica de ferramentas sobre as APIs da OpenAI e da
          Anthropic, o consumo caiu em até 92% por pergunta e o recurso voltou a
          ser utilizável.
        </p>
        <p>
          O provedor de IA deixou de ser ponto único de falha: um failover
          OpenAI ↔ Anthropic, controlado por um circuit breaker em Redis, troca
          de provedor quando o principal degrada.
        </p>
        <p>
          Cada tipo de tarefa (classificação, atendimento, assistente, agentes)
          tem o seu modelo. O custo de cada chamada é o preço oficial do modelo
          vezes a margem da plataforma, registrado no momento da chamada. Nas
          respostas automáticas, dados pessoais como CPF, CNPJ e telefone são
          mascarados antes de chegar ao provedor, e texto de terceiros entra no
          prompt como dado, nunca como instrução. As respostas recebem avaliação
          dos usuários e rodam em conjuntos de teste com juiz automático.
        </p>
        <GraphFlow
          title="FAILOVER"
          rows={[
            {
              nodes: [
                { label: "Pergunta" },
                { label: "Circuit breaker (Redis)", tone: "accent" },
                { label: "OpenAI" },
              ],
            },
            {
              nodes: [
                { label: "Falha ou degradação", tone: "muted" },
                { label: "Anthropic" },
              ],
            },
          ]}
        />
      </WorkSection>

      <WorkSection title="Busca e dados">
        <p>
          A plataforma anterior era um painel em PHP com MariaDB. O novo app
          nasceu em PostgreSQL, e a migração dos clientes está em andamento,
          validada em homologação com clientes beta. Com índices redesenhados e
          full-text search nativo, a busca passou de 5–7 s para cerca de 700 ms.
        </p>
        <Decision
          title="BANCO PRINCIPAL"
          status="adotado"
          options={[
            {
              label: "PostgreSQL",
              reason: "busca em ~700 ms com full-text nativo e índices novos",
              state: "chosen",
            },
            {
              label: "MariaDB (painel anterior)",
              reason: "busca em 5–7 s",
              state: "rejected",
            },
          ]}
        />
      </WorkSection>

      <WorkSection title="Entrega contínua">
        <p>
          Os deploys manuais deram lugar a releases automatizados: 133 em 14
          semanas, com a cobertura de testes saindo de 0% para 98% e varredura
          de segurança no pipeline. O CI é o portão: o deploy só dispara depois
          de um CI verde, e a cobertura abaixo de 95% reprova o pipeline.
        </p>
        <GraphSpec
          title="PIPELINE"
          rows={[
            { label: "Build e deploy", value: "Docker, GitHub Actions" },
            {
              label: "Portão de CI",
              value: "lint, typecheck, testes, cobertura",
              accent: true,
            },
            {
              label: "Testes",
              value: "Vitest: unit, integração, e2e",
            },
            { label: "Rollout", value: "rolling, uma réplica por vez" },
            { label: "Versões", value: "CalVer, uma tag por release" },
            {
              label: "Segurança",
              value: "Snyk, Semgrep, Gitleaks, Trivy",
            },
          ]}
        />
      </WorkSection>

      <WorkSection title="Backup e conformidade">
        <p>
          Três contratos de backup dedicado só foram possíveis com backups
          diários criptografados, cópia off-site e retenção de 90 dias em
          conformidade com a LGPD, sobre PostgreSQL, BullMQ e S3.
        </p>
        <GraphSpec
          title="BACKUP DEDICADO"
          rows={[
            { label: "Frequência", value: "diária, criptografada" },
            { label: "Cópia", value: "off-site" },
            { label: "Retenção", value: "90 dias, em conformidade com a LGPD" },
          ]}
        />
      </WorkSection>

      <WorkSection title="Conectado ao Claude, ChatGPT e Cursor">
        <p>
          Um servidor MCP com OAuth 2.1 e PKCE leva o produto para dentro dessas
          ferramentas, herdando o RBAC de cada usuário: quem não pode ver algo
          no produto também não vê pela IA.
        </p>
        <GraphFlow
          title="ACESSO"
          rows={[
            {
              nodes: [
                { label: "Claude, ChatGPT, Cursor" },
                { label: "OAuth 2.1 + PKCE", tone: "accent" },
              ],
            },
            {
              nodes: [
                { label: "Servidor MCP" },
                { label: "RBAC do usuário", tone: "accent" },
              ],
            },
          ]}
        />
      </WorkSection>

      <WorkSection title="Decisões de arquitetura">
        <Decision
          title="PERMISSÕES"
          status="adotado"
          options={[
            {
              label: "Perfil recurso × ação",
              reason: "nega por padrão; a checagem fica no service",
              state: "chosen",
            },
            {
              label: "Só papéis fixos",
              reason: "grosso demais para o que cada cliente pede",
              state: "rejected",
            },
          ]}
        />
        <Decision
          title="RISCO DE SLA"
          status="adotado"
          options={[
            {
              label: "Heurística explicável",
              reason: "todo selo mostra o motivo e funciona no primeiro dia",
              state: "chosen",
            },
            {
              label: "Modelo treinado",
              reason:
                "tiraria dados de clientes do banco e daria nota sem motivo",
              state: "rejected",
            },
          ]}
        />
        <Decision
          title="ESCRITA DA IA"
          status="adotado"
          options={[
            {
              label: "Confirmação no servidor",
              reason: "a IA só propõe; executar é um clique do usuário",
              state: "chosen",
            },
            {
              label: "Confirmação pelo modelo",
              reason: "um prompt injetado bastaria para gravar",
              state: "rejected",
            },
            {
              label: "Autopilot",
              reason: "opt-in do admin, tudo registrado",
            },
            {
              label: "Modo Teste",
              reason: "o servidor simula as escritas sem gravar",
            },
          ]}
        />
        <Decision
          title="SERVIDOR MCP"
          status="adotado"
          options={[
            {
              label: "Adaptador sobre as ferramentas da IA",
              reason: "mesmo RBAC, mesmo processo, zero infra nova",
              state: "chosen",
            },
            {
              label: "Uma ferramenta por rota da API",
              reason: "o modelo resolveria IDs e filtros sozinho",
              state: "rejected",
            },
          ]}
        />
        <Decision
          title="BUSCA DA IA"
          status="adotado"
          options={[
            {
              label: "Híbrida: texto + pgvector",
              reason: "acha por significado e respeita as permissões",
              state: "chosen",
            },
            {
              label: "Só texto por ferramenta",
              reason: "não acha o que usa outras palavras",
              state: "rejected",
            },
          ]}
        />
      </WorkSection>

      <GraphSpec
        title="STACK"
        rows={[
          { label: "Linguagem", value: "TypeScript, Node.js" },
          { label: "Front-end", value: "Next.js" },
          { label: "Dados", value: "PostgreSQL, Redis, AWS S3" },
          { label: "Filas", value: "BullMQ" },
          { label: "IA", value: "OpenAI, Anthropic, MCP" },
        ]}
      />
    </WorkPage>
  );
}
