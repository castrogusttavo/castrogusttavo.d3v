import type { NextRequest } from "next/server";
import { CalError, createBooking } from "@/lib/cal";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validTimeZone(tz: string) {
  try {
    new Intl.DateTimeFormat("pt-BR", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;

  const start = typeof body?.start === "string" ? body.start : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const timeZone = typeof body?.timeZone === "string" ? body.timeZone : "";
  const notes = typeof body?.notes === "string" ? body.notes.trim() : "";
  const website = typeof body?.website === "string" ? body.website : "";

  // Campo-armadilha: humano não vê, robô preenche.
  if (website) return Response.json({ ok: true });

  if (
    Number.isNaN(Date.parse(start)) ||
    name.length < 2 ||
    name.length > 100 ||
    !EMAIL.test(email) ||
    email.length > 200 ||
    !validTimeZone(timeZone) ||
    notes.length > 500
  ) {
    return Response.json({ error: "Confira os dados." }, { status: 400 });
  }

  try {
    const booking = await createBooking({
      start,
      name,
      email,
      timeZone,
      notes: notes || undefined,
    });
    return Response.json({
      ok: true,
      booking: {
        start: booking.start,
        end: booking.end,
        meetingUrl: booking.meetingUrl ?? booking.location ?? null,
      },
    });
  } catch (error) {
    if (error instanceof CalError && error.status === 400) {
      return Response.json(
        { error: "Esse horário acabou de ser ocupado. Escolha outro." },
        { status: 409 },
      );
    }
    return Response.json(
      { error: "Não consegui concluir o agendamento." },
      { status: 502 },
    );
  }
}
