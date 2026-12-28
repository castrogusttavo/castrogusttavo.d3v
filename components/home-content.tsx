"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { CommandIcon } from "@hugeicons-pro/core-solid-sharp";
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import { Button } from "@ui-sdk/react/button";
import { DialogTrigger } from "@ui-sdk/react/dialog";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { CalDialog } from "@/components/cal-dialog";
import { ContactDialog } from "@/components/contact-dialog";
import { commandMenu } from "@/lib/command-menu";

const formatHour = () =>
  new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

export function HomeContent({
  nexoLink,
  hasPosts,
}: {
  nexoLink: ReactNode;
  hasPosts: boolean;
}) {
  const [formatedHour, setFormatedHour] = useState("");

  useEffect(() => {
    setFormatedHour(formatHour());
    const id = setInterval(() => setFormatedHour(formatHour()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="max-w-120 mx-auto w-full mt-25 px-4 md:px-0 flex flex-col gap-12 font-sans">
      <div className="flex flex-col gap-9">
        <div className="flex items-center gap-2">
          <Avatar className="size-12">
            <AvatarImage
              src="/me.webp"
              alt=""
              width={384}
              height={384}
              className="size-12 scale-125"
            />
            <AvatarFallback>
              <span aria-hidden="true">GC</span>
              <span data-slot="visually-hidden">castrogusttavo</span>
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5 text-foreground">
            <h1 className="w-fit text-sm font-medium">Gusttavo Castro</h1>
            <span className="text-xs font-normal text-muted-foreground">
              {formatedHour || "\u00A0"}
            </span>
          </div>
          <DialogTrigger
            controller={commandMenu}
            aria-label="Abrir busca"
            render={
              <Button className="ml-auto flex size-8 p-0 border-none hover:bg-background" />
            }
          >
            <HugeiconsIcon icon={CommandIcon} size={16} />
          </DialogTrigger>
        </div>
        <div className="flex flex-col gap-9">
          <div className="flex flex-col gap-5 text-sm font-normal text-balance text-muted-foreground">
            <p>
              Sou engenheiro backend e construo produtos SaaS, do banco de dados
              à camada de IA.
            </p>
            <p>
              Normalmente eu cuido do backend inteiro: dados, APIs, filas,
              deploy e, ultimamente, a IA que roda em cima disso tudo.
            </p>
            <p>
              Hoje sou o único engenheiro no produto da Stratus, usado por 1000+
              pessoas em 12 empresas. Antes passei pela Adaptworks, e por fora
              estou construindo o {nexoLink} e mais algumas coisas em público.
            </p>
            <p>
              Os detalhes estão nos cases abaixo, e o código,{" "}
              <Link
                href="https://github.com/castrogusttavo"
                className="text-foreground font-medium no-underline hover:underline"
              >
                no meu GitHub
              </Link>
              .
              {hasPosts ? (
                <>
                  {" "}
                  Também escrevo{" "}
                  <Link
                    href="/blog"
                    className="text-foreground font-medium no-underline hover:underline"
                  >
                    no blog
                  </Link>
                  .
                </>
              ) : null}
            </p>
            <p>
              Trabalho com backend há mais de 3 anos, moro em São Paulo e aceito
              vaga remota.
            </p>
            <p>
              Se você está contratando para uma vaga de backend e acha que eu me
              encaixo, estou aberto. Vamos conversar.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <CalDialog />
            <ContactDialog />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-xs uppercase font-medium tracking-[0.03em] text-foreground">
          EXPERIÊNCIA
        </h2>
        <div className="flex flex-col gap-2">
          <Button
            className="justify-between font-normal hover:bg-background"
            render={<Link href="/works/stratus" />}
          >
            Stratus <ArrowRight />
          </Button>
          <Button
            className="justify-between font-normal hover:bg-background"
            render={<Link href="/works/adaptworks" />}
          >
            Adaptworks <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-xs uppercase tracking-[0.03em] font-medium text-foreground">
          EXPERIMENTOS
        </h2>
        <div className="flex flex-col gap-2">
          <Button
            className="justify-between font-normal hover:bg-background"
            render={
              <Link
                href="https://github.com/castrogusttavo/busca"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Busca
            <ArrowRight />
          </Button>
          <Button
            className="justify-between font-normal hover:bg-background"
            render={
              <Link
                href="https://github.com/castrogusttavo/hypr-island"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Hypr Island
            <ArrowRight />
          </Button>
          <Button
            className="justify-between font-normal hover:bg-background"
            render={
              <Link
                href="https://github.com/castrogusttavo/hypr-menubar"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Hypr Menubar
            <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-xs uppercase tracking-[0.03em] font-medium text-foreground">
          PROJETOS
        </h2>
        <div className="flex flex-col gap-2">
          <Button
            className="justify-between font-normal hover:bg-background"
            render={<Link href="/projects/nexo" />}
          >
            Nexo
            <ArrowRight />
          </Button>
          <Button
            className="justify-between font-normal hover:bg-background"
            render={<Link href="/projects/lpa2v-appsec" />}
          >
            AppSec - LPA2v
            <ArrowRight />
          </Button>
          <Button
            className="justify-between font-normal hover:bg-background"
            render={<Link href="/projects/ghp" />}
          >
            GHP
            <ArrowRight />
          </Button>
          <Button
            disabled
            className="justify-between font-normal hover:bg-background"
            onClick={() => window.open("", "_blank", "noopener,noreferrer")}
          >
            Advent of system design
            <ArrowRight />
          </Button>
          <Button
            disabled
            className="justify-between font-normal hover:bg-background"
            onClick={() => window.open("", "_blank", "noopener,noreferrer")}
          >
            Patagochi
            <ArrowRight />
          </Button>
          <Button
            disabled
            className="justify-between font-normal hover:bg-background"
            onClick={() => window.open("", "_blank", "noopener,noreferrer")}
          >
            Markdown Friendly
            <ArrowRight />
          </Button>
        </div>
      </div>
    </main>
  );
}
