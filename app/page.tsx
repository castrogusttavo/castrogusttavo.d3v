"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@ui-sdk/react/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const formatHour = () =>
  new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

export default function Home() {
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
            src="/_me@2x.png"
            alt=""
            width={256}
            height={256}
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
              Sou o Gusttavo, engenheiro backend - construo produtos SaaS, do
              banco de dados à camada de IA.
            </p>
            <p>
              Normalmente eu cuido do backend inteiro: dados, APIs, filas,
              deploy, e, ultimamente a IA que roda em cima disso tudo.
            </p>
            <p>
              Hoje estou na Stratus, antes passei pela Adaptworks, e por fora
              estou construindo construindo o{" "}
              <Link
                href=""
                className="text-foreground font-medium no-underline hover:underline"
              >
                Nexo
              </Link>{" "}
              e mais algumas coisas em público.
            </p>
            <p>Veja no que estou mexendo.</p>
            <p>
              Se você está contratando para uma vaga de backend e acha que eu me
              encaixo, estou aberto. Vamos conversar.
            </p>
          </div>
          <Button
            className="w-fit font-normal"
            onClick={() =>
              window.open(
                "https://cal.com/castrogusttavo/15min",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            Agende um horário
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase font-medium tracking-[0.03em] text-foreground">
          EMPRESAS
        </span>
        <div className="flex flex-col gap-2">
          <Button
            className="hover:px-6 justify-between font-normal"
            onClick={() =>
              window.open(
                "https://stratustelecom.com.br",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            Stratus <ArrowRight />
          </Button>
          <Button
            className="hover:px-6 justify-between font-normal"
            onClick={() =>
              window.open(
                "https://adapt.works",
                "_blank",
                "noopener,noreferrer",
              )
            }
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
            onClick={() =>
              window.open("https://nexopm.com", "_blank", "noopener,noreferrer")
            }
          >
            Nexo
            <ArrowRight />
          </Button>
          <Button
            className="hover:px-6 justify-between font-normal"
            onClick={() =>
              window.open(
                "https://github.com/castrogusttavo/lpa2v-appsec",
                "_blank",
                "noopener,noreferrer",
              )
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
        <div className="flex flex-col gap-1 text-[14px]">
          <span className="text-muted-foreground">TypeScript</span>
          <span className="text-muted-foreground">PostgreSQL</span>
          <span className="text-muted-foreground">Redis</span>
          <span className="text-muted-foreground">AWS S3</span>
          <span className="text-muted-foreground">Docker</span>
          <span className="text-muted-foreground">BullMq</span>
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
      <pre className="text-xs font-normal text-muted-foreground">
        © 2026 Gusttavo Castro
      </pre>
    </main>
  );
}
