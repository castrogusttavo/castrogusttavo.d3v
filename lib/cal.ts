// Cliente da API v2 do Cal.com. Só roda no servidor: a chave nunca vai pro navegador.
// Cada endpoint exige uma versão diferente no header `cal-api-version`.

const BASE = "https://api.cal.com/v2";

const VERSION = {
  slots: "2024-09-04",
  bookings: "2026-02-25",
} as const;

export class CalError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function config() {
  const key = process.env.CAL_API_KEY;
  const username = process.env.CAL_USERNAME;
  const eventTypeSlug = process.env.CAL_EVENT_SLUG;
  if (!(key && username && eventTypeSlug)) {
    throw new CalError("Agenda não configurada.", 500);
  }
  return { key, username, eventTypeSlug };
}

async function request<T>(
  path: string,
  version: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const { key } = config();
  const res = await fetch(`${BASE}${path}`, {
    method: init.method ?? "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${key}`,
      "cal-api-version": version,
      "Content-Type": "application/json",
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  const json = (await res.json().catch(() => null)) as {
    data?: T;
    error?: { message?: string } | string;
    message?: string;
  } | null;
  if (!res.ok) {
    const detail =
      typeof json?.error === "string" ? json.error : json?.error?.message;
    throw new CalError(
      detail ?? json?.message ?? "Erro na agenda.",
      res.status,
    );
  }
  return json?.data as T;
}

export type Slots = Record<string, { start: string }[]>;

export function getSlots(start: string, end: string, timeZone: string) {
  const { username, eventTypeSlug } = config();
  const query = new URLSearchParams({
    username,
    eventTypeSlug,
    start,
    end,
    timeZone,
  });
  return request<Slots>(`/slots?${query}`, VERSION.slots);
}

export type BookingInput = {
  start: string;
  name: string;
  email: string;
  timeZone: string;
  notes?: string;
};

export type Booking = {
  uid: string;
  start: string;
  end: string;
  location?: string;
  meetingUrl?: string;
};

export function createBooking(input: BookingInput) {
  const { username, eventTypeSlug } = config();
  return request<Booking>("/bookings", VERSION.bookings, {
    method: "POST",
    body: {
      start: input.start,
      username,
      eventTypeSlug,
      attendee: {
        name: input.name,
        email: input.email,
        timeZone: input.timeZone,
      },
      ...(input.notes
        ? { bookingFieldsResponses: { notes: input.notes } }
        : {}),
    },
  });
}
