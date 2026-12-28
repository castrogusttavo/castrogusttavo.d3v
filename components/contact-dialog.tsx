"use client";

import { Button } from "@ui-sdk/react/button";
import {
  createDialogController,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";
import { toast } from "@ui-sdk/react/toast";
import { X } from "lucide-react";
import { type ReactNode, useState } from "react";

const ADDRESS = "contato@castrogusttavo.com.br";

export function ContactDialog({
  label = "Envie um e-mail",
  linkClassName,
  controller,
}: {
  label?: ReactNode;
  /** Com `linkClassName` o gatilho vira um texto clicável, sem o estilo de botão. */
  linkClassName?: string;
  /** Com `controller` não há gatilho: quem abre é o código. */
  controller?: ReturnType<typeof createDialogController<unknown, string>>;
}) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [ownController] = useState(() =>
    createDialogController<unknown, string>(),
  );
  const dialog = controller ?? ownController;

  async function submit(form: FormData) {
    setSending(true);
    setError(null);
    const toastId = toast.loading("Enviando e-mail…");
    const fail = (message: string) => {
      setError(message);
      toast.update(toastId, {
        title: "Não enviei",
        description: message,
        type: "error",
        duration: 6000,
      });
    };
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
          website: form.get("website"),
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        fail(json?.error ?? "Não consegui enviar. Tente de novo.");
        return;
      }
      dialog.close();
      toast.update(toastId, {
        title: "E-mail enviado",
        description: "Já te respondo.",
        type: "success",
        duration: 6000,
      });
    } catch {
      fail("Sem conexão. Tente de novo.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog controller={dialog}>
      {controller ? null : (
        <DialogTrigger
          render={
            linkClassName ? (
              <button
                type="button"
                className={`inline h-auto cursor-pointer border-0 bg-transparent p-0 text-left text-[length:inherit] whitespace-normal hover:bg-transparent ${linkClassName}`}
              />
            ) : (
              <Button className="w-fit" />
            )
          }
        >
          {label}
        </DialogTrigger>
      )}
      <DialogBackdrop />
      <DialogContent className="max-h-[92dvh] w-[min(96vw,480px)] max-w-none gap-0 overflow-y-auto p-6 md:p-8">
        <DialogTitle className="sr-only">Enviar e-mail</DialogTitle>
        <DialogDescription className="sr-only">
          Escreva uma mensagem. Ela chega direto na minha caixa de entrada.
        </DialogDescription>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit(new FormData(event.currentTarget));
          }}
          className="flex flex-col gap-4"
          aria-label="Enviar e-mail"
        >
          <span className="text-xs font-medium uppercase tracking-[0.03em]">
            Envie um e-mail
          </span>
          <Field>
            <FieldLabel>Nome</FieldLabel>
            <Input
              name="name"
              placeholder="James Bond"
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
            />
          </Field>
          <Field>
            <FieldLabel>E-mail</FieldLabel>
            <Input
              name="email"
              placeholder="james@bond.com"
              type="email"
              required
              autoComplete="email"
            />
          </Field>
          <Field>
            <FieldLabel>Mensagem</FieldLabel>
            <Textarea
              name="message"
              placeholder="Tenho uma missão pra você. Vamos conversar?"
              required
              minLength={10}
              maxLength={2000}
              rows={5}
            />
          </Field>
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}{" "}
              <a
                href={`mailto:${ADDRESS}`}
                className="underline underline-offset-4"
              >
                {ADDRESS}
              </a>
            </p>
          ) : null}
          <Button
            type="submit"
            disabled={sending}
            className="w-fit font-normal"
          >
            {sending ? "Enviando…" : "Enviar"}
          </Button>
        </form>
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
