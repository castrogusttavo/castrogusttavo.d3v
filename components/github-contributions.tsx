"use client";

import {
  createTooltipController,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@ui-sdk/react/tooltip";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { LoaderCircle } from "lucide-react";
import { use, useState } from "react";
import type { Activity } from "@/components/contribution-graph";
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/components/contribution-graph";
import { cn } from "@/lib/utils";

// Ex.: "3 commits em 20 de dezembro."
function describe({ count, date }: Activity) {
  const day = format(parseISO(date), "d 'de' MMMM", { locale: ptBR });
  if (count === 0) return `Nenhum commit em ${day}.`;
  return `${count} commit${count > 1 ? "s" : ""} em ${day}.`;
}

const labels = {
  months: "Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez".split(" "),
  legend: { less: "Menos", more: "Mais" },
};

export function GitHubContributions({
  contributions,
  githubUrl,
  className,
}: {
  contributions: Promise<Activity[]>;
  githubUrl?: string;
  className?: string;
}) {
  const data = use(contributions);
  // Um tooltip só, fora do <svg>: um <div> dentro de SVG não é desenhado.
  const [tooltip] = useState(() => createTooltipController<string>());

  if (data.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Commits indisponíveis.{" "}
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            Ver no GitHub
          </a>
        )}
      </p>
    );
  }

  return (
    <>
      <ContributionGraph
        className={cn("mx-auto py-2", className)}
        data={data}
        blockSize={11}
        blockMargin={3}
        blockRadius={2}
        labels={labels}
      >
        <ContributionGraphCalendar
          className="no-scrollbar px-2"
          title="Commits no GitHub"
        >
          {({ activity, dayIndex, weekIndex }) => (
            <TooltipTrigger
              controller={tooltip}
              payload={describe(activity)}
              aria-label={describe(activity)}
              render={<g />}
            >
              <ContributionGraphBlock
                activity={activity}
                dayIndex={dayIndex}
                weekIndex={weekIndex}
              />
            </TooltipTrigger>
          )}
        </ContributionGraphCalendar>

        <ContributionGraphFooter className="px-2">
          <ContributionGraphTotalCount>
            {({ totalCount }) => (
              <div className="text-muted-foreground">
                {totalCount.toLocaleString("pt-BR")}{" "}
                {totalCount === 1 ? "commit" : "commits"} no último ano
                {githubUrl && (
                  <>
                    {" "}
                    no{" "}
                    <a
                      className="text-foreground link-underline"
                      href={githubUrl}
                      target="_blank"
                      rel="noopener"
                    >
                      GitHub
                    </a>
                    .
                  </>
                )}
              </div>
            )}
          </ContributionGraphTotalCount>

          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
      <Tooltip controller={tooltip}>
        <TooltipContent<string>>{(state) => state.payload}</TooltipContent>
      </Tooltip>
    </>
  );
}

export function GitHubContributionsFallback() {
  return (
    <div className="flex h-40.5 w-full items-center justify-center">
      <LoaderCircle
        role="status"
        aria-label="Carregando commits"
        className="size-4 animate-spin text-muted-foreground"
      />
    </div>
  );
}
