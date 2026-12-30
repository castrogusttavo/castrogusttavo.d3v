import { cacheLife } from "next/cache";

/** Meses no formato `AAAA-MM`. Sem `end`, o trabalho é o atual. */
type Period = { start: string; end?: string };

const MONTHS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const formatMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
};

const toMonths = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month;
};

function WorkPeriod({ start, end }: Period) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "atual"}`;
}

/** Tempo de casa, como `[ 1y 11m ]`. O primeiro e o último mês contam. */
async function WorkTenure({ start, end }: Period) {
  "use cache";
  cacheLife("days");

  const last =
    end ??
    new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const total = toMonths(last) - toMonths(start) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;

  const short = [years && `${years}y`, months && `${months}m`];
  const long = [
    years && `${years} ${years === 1 ? "ano" : "anos"}`,
    months && `${months} ${months === 1 ? "mês" : "meses"}`,
  ];

  return (
    <span className="whitespace-nowrap font-mono text-sm font-medium text-muted-foreground">
      <span aria-hidden="true">[ {short.filter(Boolean).join(" ")} ]</span>
      <span className="sr-only">
        Tempo na empresa: {long.filter(Boolean).join(" e ")}
      </span>
    </span>
  );
}

export { type Period, WorkPeriod, WorkTenure };
