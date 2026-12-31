import type { Metadata } from "next";
import { AutoplayVideo } from "@/components/autoplay-video";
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
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd, PERSON_ID } from "../../json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Patagochi: o pato de borracha inteligente",
  description:
    "Um pato de borracha pra quem programa: você conta o bug em voz alta e ele devolve uma pergunta por vez, até você achar o erro.",
  path: "/projects/patagochi",
  ownImage: true,
});

const SITE = "https://patagochi.castrogusttavo.com.br";

const highlights = [
  {
    title: "Fale ou escreva",
    description:
      "Segure espaço e conte o que travou. Tem gente do lado? Digite.",
  },
  {
    title: "Pergunta antes de resolver",
    description: "Uma pergunta por vez. A resposta vem quando você pede.",
  },
  {
    title: "A IA que você escolher",
    description:
      "Claude Code ou uma chave da Anthropic, OpenAI, Gemini, Groq ou OpenRouter.",
  },
  {
    title: "Vê a tela, se você deixar",
    description:
      "Vem desligado. Ligado, cada pergunta leva uma foto do monitor.",
  },
  {
    title: "Dez vozes sem internet",
    description:
      "Rodam no computador, de graça. Uma chave do Gemini ou da OpenAI traz outras.",
  },
  {
    title: "Reage à conversa",
    description:
      "Segue o mouse, vira três bolinhas pra pensar e faz festa quando você resolve.",
  },
];

export default function PatagochiPage() {
  return (
    <ProjectPage>
      <PageJsonLd
        name="Patagochi"
        path="/projects/patagochi"
        entity={{
          "@type": "SoftwareApplication",
          name: "Patagochi",
          description:
            "App de computador que faz o papel do pato de borracha do programador: você explica o bug em voz alta e ele responde com a próxima pergunta.",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Linux, Windows",
          sameAs: [SITE],
          author: { "@id": PERSON_ID },
        }}
      />
      <ProjectHeader>
        <div>
          <ProjectTitle>Patagochi</ProjectTitle>
          <ProjectLead>O pato de borracha inteligente.</ProjectLead>
        </div>
        <ProjectAction href={SITE}>Conhecer o pato</ProjectAction>
      </ProjectHeader>

      <figure className="space-y-3">
        <AutoplayVideo
          src="/projects/patagochi/video.mp4"
          captions="/projects/patagochi/legendas.vtt"
          poster="/projects/patagochi/capa.webp"
          label="Pausar ou tocar o vídeo do Patagochi"
          width={1280}
          height={720}
        />
        <figcaption className="text-sm text-muted-foreground">
          Vídeo inteiro gerado por IA
        </figcaption>
      </figure>

      <ProjectSection label="Visão geral">
        <Prose>
          <p>
            Travou num bug? O conselho clássico é explicar o código, em voz
            alta, pra um pato de borracha. No meio da explicação, o erro
            aparece. O truque ficou famoso com o livro O Programador Pragmático,
            de 1999, e só tem um defeito: o pato não responde.
          </p>
          <p>
            O Patagochi responde. É um app de computador: você segura espaço,
            conta o que travou, e ele devolve uma pergunta por vez, falada e
            escrita, até você achar o erro. Se travar de verdade, é só pedir a
            solução.
          </p>
          <p>Roda no Linux e no Windows. O macOS está a caminho.</p>
        </Prose>
      </ProjectSection>

      <ProjectSection label="Feitos">
        <StepList className="min-w-0 space-y-4 text-base leading-7">
          <Step>
            A gravação da sua voz não sai do computador. A fala vira texto ali
            mesmo, e a IA recebe só a conversa escrita, mais uma foto da tela se
            você ligar essa opção (reconhecimento de voz local, com
            sherpa-onnx).
          </Step>
          <Step>
            O pato parava no meio da fala, com 1,7 s de silêncio entre duas
            frases, quando a IA demorava pra escrever. Agora ele só começa
            quando já tem som pronto pra cobrir o que falta (fila de áudio com
            espera máxima de 5 s).
          </Step>
          <Step>
            Ele lia “cache” como “cacho” e “350 ms” como “meses”. Criei uma
            lista de pronúncia pros termos de programação, e cada um só entra
            depois de passar por um teste de escuta (a voz fala, um transcritor
            confere).
          </Step>
          <Step>
            Levei pra Rust o pato felpudo e os movimentos do open-bot-avatar,
            biblioteca do Dominik Scholz feita pra navegador. Testes comparam as
            poses com as da original (OpenGL dentro de uma janela GTK 4).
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
          <Detail label="Período">Dez 2026 – atual</Detail>
          <Detail label="Stack">Rust, GTK 4 e OpenGL</Detail>
          <Detail label="Sistema">Linux e Windows</Detail>
        </DetailList>
      </ProjectSection>

      <ProjectSection label="Links">
        <LinkList className="flex gap-4">
          <ExternalLink href={SITE}>Site</ExternalLink>
        </LinkList>
      </ProjectSection>
    </ProjectPage>
  );
}
