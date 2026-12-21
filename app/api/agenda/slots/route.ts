import type { NextRequest } from "next/server";
import { CalError, getSlots } from "@/lib/cal";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function validTimeZone(tz: string) {
  try {
    new Intl.DateTimeFormat("pt-BR", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const start = searchParams.get("start") ?? "";
  const end = searchParams.get("end") ?? "";
  const timeZone = searchParams.get("timeZone") ?? "America/Sao_Paulo";

  if (!(DATE.test(start) && DATE.test(end)) || start > end) {
    return Response.json({ error: "Período inválido." }, { status: 400 });
  }
  if (!validTimeZone(timeZone)) {
    return Response.json({ error: "Fuso inválido." }, { status: 400 });
  }

  try {
    const slots = await getSlots(start, end, timeZone);
    return Response.json({ slots });
  } catch (error) {
    const status = error instanceof CalError ? error.status : 500;
    return Response.json(
      { error: "Não consegui carregar os horários." },
      { status: status >= 500 ? 502 : status },
    );
  }
}
