"use client";

import { Button } from "@ui-sdk/react/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { CalDialog } from "@/components/cal-dialog";

const formatHour = () =>
  new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

const STACK = [
  "TypeScript",
  "Node.js",
  "Next.js",
  "Elysia.js",
  "BullMQ",
  "PostgreSQL",
  "pgvector",
  "Redis",
  "AWS S3",
  "Docker",
  "WebSockets",
  "RAG",
  "MCP",
  "OpenAI",
  "Anthropic",
];

const STACK_COLUMNS = Array.from(
  { length: Math.ceil(STACK.length / 5) },
  (_, index) => STACK.slice(index * 5, index * 5 + 5),
);

export function HomeContent({ nexoLink }: { nexoLink: ReactNode }) {
  const [formatedHour, setFormatedHour] = useState("");

  useEffect(() => {
    setFormatedHour(formatHour());
    const id = setInterval(() => setFormatedHour(formatHour()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="max-w-120 mx-auto w-full mt-25 pb-4 flex flex-col gap-18 font-sans">
      <div className="flex flex-col gap-9">
        <div className="flex items-center gap-2">
          <Image
            src="/me.webp"
            alt=""
            width={384}
            height={384}
            quality={100}
            className="size-12 rounded-full"
          />
          <div className="flex flex-col gap-0.5 text-foreground">
            <h1 className="w-fit text-sm font-medium">Gusttavo Castro</h1>
            <span className="text-xs font-normal text-muted-foreground">
              {formatedHour || "\u00A0"}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-9">
          <div className="flex flex-col gap-5 text-sm font-normal text-balance text-muted-foreground">
            <p>
              Você já fez um site que travou o seu próprio computador? Eu já.
            </p>
            <p>
              Era uma plataforma de ícones em Next.js. Sem paginação, ela trazia
              tudo de uma vez: uns 5 segundos, às vezes mais, e o PC parava. Eu
              era frontend e mal sabia fazer uma API. Apaguei o projeto.
            </p>
            <p>
              Ainda no front, decidi aprender backend pra construir software de
              verdade. Um ano depois, migrei de vez.
            </p>
            <p>
              Hoje sou o único engenheiro no produto da Stratus. O sistema
              antigo não tinha nada e era uma bagunça. Eu escrevi o que faltava:
              ADRs, a documentação de todas as APIs em OpenAPI e duas
              documentações na web, uma pra quem usa e outra pra quem
              desenvolve.
            </p>
            <p>
              Porque, pra mim, software sem documentação é software inútil e mal
              feito. E tem outra coisa que eu não aguento: visual feito 100% por
              IA, sem ninguém tratar pra ficar decente.
            </p>
            <p>
              Fora do trabalho, construo o {nexoLink} e mais algumas coisas em
              público. Nos meus side-projects eu sigo uma filosofia:
              local-first.{" "}
              <Link
                href="https://github.com/castrogusttavo"
                className="text-foreground font-medium no-underline hover:underline"
              >
                Veja no que estou mexendo
              </Link>
              .
            </p>
            <p>
              Se você está contratando para uma vaga de backend e acha que eu me
              encaixo, estou aberto. Vamos conversar.
            </p>
          </div>
          <CalDialog />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase font-medium tracking-[0.03em] text-foreground">
          EMPRESAS
        </span>
        <div className="flex flex-col gap-2">
          <Button
            className="hover:px-6 justify-between font-normal"
            render={<Link href="/works/stratus" />}
          >
            Stratus <ArrowRight />
          </Button>
          <Button
            className="hover:px-6 justify-between font-normal"
            render={<Link href="/works/adaptworks" />}
          >
            Adaptworks <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.03em] font-medium text-foreground">
          PROJETOS
        </span>
        <div className="flex flex-col gap-2">
          <Button
            className="hover:px-6 justify-between font-normal"
            render={
              <Link
                href="https://nexopm.com"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Nexo
            <ArrowRight />
          </Button>
          <Button
            className="hover:px-6 justify-between font-normal"
            render={
              <Link
                href="https://github.com/castrogusttavo/lpa2v-appsec"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            AppSec - LPA2v
            <ArrowRight />
          </Button>
          <Button
            disabled
            className="hover:px-6 justify-between font-normal"
            onClick={() => window.open("", "_blank", "noopener,noreferrer")}
          >
            Advent of system design
            <ArrowRight />
          </Button>
          <Button
            disabled
            className="hover:px-6 justify-between font-normal"
            onClick={() => window.open("", "_blank", "noopener,noreferrer")}
          >
            Patagochi
            <ArrowRight />
          </Button>
          <Button
            disabled
            className="hover:px-6 justify-between font-normal"
            onClick={() => window.open("", "_blank", "noopener,noreferrer")}
          >
            Markdown Friendly
            <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.03em] font-medium text-foreground">
          MINHA STACK
        </span>
        <div className="grid grid-cols-3 gap-x-6 text-[14px]">
          {STACK_COLUMNS.map((column) => (
            <div key={column[0]} className="flex flex-col gap-1">
              {column.map((item) => (
                <span key={item} className="text-muted-foreground">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.03em] font-medium text-foreground">
          CONTATO
        </span>
        <div className="flex flex-col gap-1 text-[14px]">
          <Link
            href="mailto:castrogusttavo.dev@gmail.com"
            className="text-muted-foreground no-underline hover:text-foreground"
          >
            Email
          </Link>
          <Link
            href="https://x.com/gustad3v"
            className="text-muted-foreground no-underline hover:text-foreground"
          >
            Twitter
          </Link>
          <Link
            href="https://linkedin.com/in/castrogusttavo"
            className="text-muted-foreground no-underline hover:text-foreground"
          >
            LinkedIn
          </Link>
          <Link
            href="https://github.com/castrogusttavo"
            className="text-muted-foreground no-underline hover:text-foreground"
          >
            GitHub
          </Link>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs font-normal text-muted-foreground">
        <pre>© 2026 Gusttavo Castro</pre>
        <Link
          href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fcastrogusttavo.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground no-underline hover:text-foreground"
        >
          PageSpeed: 100
        </Link>
      </div>
    </main>
  );
}
