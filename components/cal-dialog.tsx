"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";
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
import { ChevronLeft, X } from "lucide-react";
import { useEffect, useState } from "react";

type Slots = Record<string, { start: string }[]>;
type Step = "pick" | "form";

const pad = (n: number) => String(n).padStart(2, "0");
const dayKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const timeOf = (iso: string) => iso.slice(11, 16);

/** A API devolve em UTC: converte para o fuso de quem agendou. */
function whenLabel(iso: string, timeZone: string) {
  return new Date(iso).toLocaleString("pt-BR", {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function dayLabel(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function CalDialog({
  label = "Agende um horário",
  controller,
}: {
  label?: string;
  /** Com `controller` não há gatilho: quem abre é o código. */
  controller?: ReturnType<typeof createDialogController<unknown, string>>;
}) {
  const [opened, setOpened] = useState(false);
  const [ownController] = useState(() =>
    createDialogController<unknown, string>(),
  );
  const dialog = controller ?? ownController;

  return (
    <Dialog
      controller={dialog}
      onOpenChange={(open) => open && setOpened(true)}
    >
      {controller ? null : (
        <DialogTrigger render={<Button className="w-fit font-normal" />}>
          {label}
        </DialogTrigger>
      )}
      <DialogBackdrop />
      <DialogContent className="max-h-[92dvh] w-[min(96vw,720px)] max-w-none gap-0 overflow-y-auto p-0">
        <DialogTitle className="sr-only">Agendar conversa</DialogTitle>
        <DialogDescription className="sr-only">
          Escolha um horário de 15 minutos. A reunião acontece por vídeo.
        </DialogDescription>
        {opened ? <Booking onBooked={() => dialog.close()} /> : null}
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

function Booking({ onBooked }: { onBooked: () => void }) {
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

  async function submit(form: FormData) {
    if (!slot) return;
    setSubmitting(true);
    setFormError(null);
    const toastId = toast.loading("Agendando…", {
      description: "Pode levar alguns segundos.",
    });
    const fail = (message: string) => {
      setFormError(message);
      toast.update(toastId, {
        title: "Não agendei",
        description: message,
        type: "error",
        duration: 6000,
      });
    };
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
        fail(json.error ?? "Não consegui agendar. Tente de novo.");
        if (res.status === 409) {
          setStep("pick");
          setSlot(null);
          setMonth(new Date(month));
        }
        return;
      }
      const start: string = json.booking?.start ?? slot;
      const meetingUrl: string | null = json.booking?.meetingUrl ?? null;
      onBooked();
      toast.update(toastId, {
        title: "Horário agendado",
        type: "success",
        description: `${whenLabel(start, timeZone)}. O convite chega no seu e-mail.`,
        duration: 6000,
        action: meetingUrl
          ? {
              label: "Abrir reunião",
              onAction: () => {
                window.open(meetingUrl, "_blank", "noopener,noreferrer");
              },
            }
          : undefined,
      });
    } catch {
      fail("Sem conexão. Tente de novo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-0 md:grid-cols-[1fr_16rem]">
      <div className="flex flex-col gap-4 p-6 md:p-8">
        {step === "form" && slot && day ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit(new FormData(event.currentTarget));
            }}
            className="flex flex-col gap-4"
            aria-label="Dados para o agendamento"
          >
            <Button
              type="button"
              onClick={() => setStep("pick")}
              className="w-fit gap-1 font-normal"
            >
              <ChevronLeft className="size-4" /> Trocar horário
            </Button>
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
            <Calendar
              className="grid w-full border-0 p-0"
              locale="pt-BR"
              showOutsideDays={false}
              min={dayKey(new Date())}
              month={dayKey(month).slice(0, 7)}
              onMonthChange={(next) => {
                const [y, m] = next.split("-").map(Number);
                setMonth(new Date(y, m - 1, 1));
              }}
              value={day}
              onValueChange={(next) => {
                setDay(next as string | null);
                setSlot(null);
              }}
              unavailable={(date) => !slots[date]?.length}
              aria-busy={loading}
            >
              <CalendarPrevious aria-label="Mês anterior" />
              <CalendarHeading className="first-letter:uppercase" />
              <CalendarNext aria-label="Próximo mês" />
              <CalendarGrid className="w-full table-fixed">
                <CalendarWeekdays>
                  {(index) => (
                    <CalendarWeekday index={index} className="w-auto" />
                  )}
                </CalendarWeekdays>
                <CalendarWeeks>
                  {(cell) => (
                    <CalendarDay value={cell.date} className="w-auto" />
                  )}
                </CalendarWeeks>
              </CalendarGrid>
            </Calendar>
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
              <Button
                key={s.start}
                type="button"
                aria-pressed={slot === s.start}
                onClick={() => {
                  setSlot(s.start);
                  setStep("form");
                }}
                data-variant={slot === s.start ? "solid" : undefined}
                className="shrink-0 font-normal tabular-nums"
              >
                {timeOf(s.start)}
              </Button>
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
