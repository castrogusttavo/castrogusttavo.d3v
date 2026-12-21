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
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Slots = Record<string, { start: string }[]>;
type Step = "pick" | "form" | "done";
type Result = { start: string; meetingUrl: string | null };

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];

const pad = (n: number) => String(n).padStart(2, "0");
const dayKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const timeOf = (iso: string) => iso.slice(11, 16);

function monthLabel(d: Date) {
  const label = d.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function dayLabel(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function CalDialog({ label = "Agende um horário" }: { label?: string }) {
  const [opened, setOpened] = useState(false);

  return (
    <Dialog onOpenChange={(open) => open && setOpened(true)}>
      <DialogTrigger render={<Button className="w-fit font-normal" />}>
        {label}
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent className="max-h-[92dvh] w-[min(96vw,720px)] max-w-none gap-0 overflow-y-auto p-0">
        <DialogTitle className="sr-only">Agendar conversa</DialogTitle>
        <DialogDescription className="sr-only">
          Escolha um horário de 15 minutos. A reunião acontece por vídeo.
        </DialogDescription>
        {opened ? <Booking /> : null}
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

function Booking() {
  const [timeZone, setTimeZone] = useState("America/Sao_Paulo");
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [slots, setSlots] = useState<Slots>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("pick");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const today = new Date();
    const first = new Date(month);
    const start = first < today ? today : first;
    const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
    const query = new URLSearchParams({
      start: dayKey(start),
      end: dayKey(last),
      timeZone,
    });

    setLoading(true);
    setLoadError(false);
    fetch(`/api/agenda/slots?${query}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json: { slots: Slots }) => {
        setSlots(json.slots ?? {});
        setLoading(false);
      })
      .catch((error) => {
        if (error?.name === "AbortError") return;
        setLoadError(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, [month, timeZone]);

  const cells = useMemo(() => {
    const offset = month.getDay();
    const total = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0,
    ).getDate();
    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from(
        { length: total },
        (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1),
      ),
    ];
  }, [month]);

  const isCurrentMonth = useMemo(() => {
    const now = new Date();
    return (
      month.getFullYear() === now.getFullYear() &&
      month.getMonth() === now.getMonth()
    );
  }, [month]);

  async function submit(form: FormData) {
    if (!slot) return;
    setSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch("/api/agenda/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start: slot,
          timeZone,
          name: form.get("name"),
          email: form.get("email"),
          notes: form.get("notes"),
          website: form.get("website"),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFormError(json.error ?? "Não consegui agendar. Tente de novo.");
        if (res.status === 409) {
          setStep("pick");
          setSlot(null);
          setMonth(new Date(month));
        }
        return;
      }
      setResult({
        start: json.booking?.start ?? slot,
        meetingUrl: json.booking?.meetingUrl ?? null,
      });
      setStep("done");
    } catch {
      setFormError("Sem conexão. Tente de novo.");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "done" && result) {
    const when = result.start.slice(0, 10);
    return (
      <div className="flex flex-col gap-4 p-8">
        <span className="text-xs font-medium uppercase tracking-[0.03em]">
          Agendado
        </span>
        <h2 className="text-xl font-medium">Combinado. Te vejo lá.</h2>
        <p className="text-muted-foreground">
          {dayLabel(when)}, às {timeOf(result.start)} ({timeZone}). O convite
          com o link da reunião chega no seu e-mail.
        </p>
        {result.meetingUrl ? (
          <a
            href={result.meetingUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="w-fit underline underline-offset-4"
          >
            Abrir link da reunião
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-0 md:grid-cols-[1fr_16rem]">
      <div className="flex flex-col gap-4 p-6 md:p-8">
        {step === "form" && slot && day ? (
          <form
            action={submit}
            className="flex flex-col gap-4"
            aria-label="Dados para o agendamento"
          >
            <button
              type="button"
              onClick={() => setStep("pick")}
              className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="size-4" /> Trocar horário
            </button>
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.03em]">
                Conversa de 15 min
              </span>
              <p className="mt-1 font-medium">
                {dayLabel(day)}, às {timeOf(slot)}
              </p>
            </div>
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
              <FieldLabel>Sobre o que você quer falar? (opcional)</FieldLabel>
              <Textarea
                name="notes"
                placeholder="Tenho uma missão pra você. Vamos conversar?"
                maxLength={500}
                rows={3}
              />
            </Field>
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            {formError ? (
              <p role="alert" className="text-sm text-destructive">
                {formError}
              </p>
            ) : null}
            <Button
              type="submit"
              disabled={submitting}
              className="w-fit font-normal"
            >
              {submitting ? "Agendando…" : "Confirmar horário"}
            </Button>
          </form>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <span className="font-medium">{monthLabel(month)}</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Mês anterior"
                  disabled={isCurrentMonth}
                  onClick={() =>
                    setMonth(
                      new Date(month.getFullYear(), month.getMonth() - 1, 1),
                    )
                  }
                  className="grid size-8 place-items-center rounded-md hover:bg-muted disabled:opacity-30"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Próximo mês"
                  onClick={() =>
                    setMonth(
                      new Date(month.getFullYear(), month.getMonth() + 1, 1),
                    )
                  }
                  className="grid size-8 place-items-center rounded-md hover:bg-muted"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
              {WEEKDAYS.map((w, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: dias da semana são fixos
                <span key={i}>{w}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1" aria-busy={loading}>
              {cells.map((date, i) => {
                if (!date) {
                  // biome-ignore lint/suspicious/noArrayIndexKey: células vazias de alinhamento
                  return <span key={`empty-${i}`} />;
                }
                const key = dayKey(date);
                const available = (slots[key]?.length ?? 0) > 0;
                const selected = key === day;
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={!available}
                    aria-pressed={selected}
                    onClick={() => {
                      setDay(key);
                      setSlot(null);
                    }}
                    className={`aspect-square rounded-md text-sm tabular-nums transition-colors ${
                      selected
                        ? "bg-foreground text-background"
                        : available
                          ? "bg-muted hover:bg-muted/70"
                          : "text-muted-foreground/40"
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {loadError
                ? "Não consegui carregar a agenda. Feche e abra de novo."
                : loading
                  ? "Carregando horários…"
                  : `Horários no fuso ${timeZone}.`}
            </p>
          </>
        )}
      </div>

      <aside className="flex flex-col gap-3 border-t p-6 md:border-t-0 md:border-l md:p-8">
        <span className="text-xs font-medium uppercase tracking-[0.03em]">
          {day ? dayLabel(day) : "Escolha um dia"}
        </span>
        {day ? (
          <div className="flex max-h-72 flex-col gap-2 overflow-y-auto">
            {(slots[day] ?? []).map((s) => (
              <button
                key={s.start}
                type="button"
                aria-pressed={slot === s.start}
                onClick={() => {
                  setSlot(s.start);
                  setStep("form");
                }}
                className={`rounded-md border px-3 py-2 text-sm tabular-nums transition-colors hover:border-foreground ${
                  slot === s.start ? "border-foreground" : ""
                }`}
              >
                {timeOf(s.start)}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Conversa de 15 minutos, por vídeo.
          </p>
        )}
      </aside>
    </div>
  );
}
