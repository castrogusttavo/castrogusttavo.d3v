"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { X } from "lucide-react";
import { useState } from "react";

const CAL_URL = "https://cal.com/castrogusttavo/15min?embed=true&theme=auto";

export function CalDialog({ label = "Agende um horário" }: { label?: string }) {
  const [opened, setOpened] = useState(false);

  return (
    <Dialog onOpenChange={(open) => open && setOpened(true)}>
      <DialogTrigger render={<Button className="w-fit font-normal" />}>
        {label}
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent className="h-[min(92dvh,720px)] w-[min(96vw,960px)] max-w-none gap-0 p-0">
        <DialogTitle className="sr-only">Agendar conversa</DialogTitle>
        <DialogDescription className="sr-only">
          Escolha um horário de 15 minutos na agenda.
        </DialogDescription>
        {opened ? (
          <iframe
            src={CAL_URL}
            title="Agenda de Gusttavo Castro"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            className="size-full rounded-lg border-0"
          />
        ) : null}
        <DialogClose
          aria-label="Fechar"
          className="absolute top-3 right-3 size-9 rounded-full bg-background/80 p-0 backdrop-blur"
        >
          <X className="size-4" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
