"use client";

import {
  createTooltipController,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@ui-sdk/react/tooltip";
import { format, parseISO } from "date-fns";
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

// Mesmo texto do GitHub: "3 contributions on December 20th."
function describe({ count, date }: Activity) {
  const day = format(parseISO(date), "MMMM do");
  if (count === 0) return `No contributions on ${day}.`;
  return `${count} contribution${count > 1 ? "s" : ""} on ${day}.`;
}

export function GitHubContributions({
  contributions,
  githubProfileUrl,
  className,
}: {
  contributions: Promise<Activity[]>;
  githubProfileUrl: string;
  className?: string;
}) {
  const data = use(contributions);
  // Um tooltip só, fora do <svg>: um <div> dentro de SVG não é desenhado.
  const [tooltip] = useState(() => createTooltipController<string>());

  return (
    <>
      <ContributionGraph
        className={cn("mx-auto py-2", className)}
        data={data}
        blockSize={11}
        blockMargin={3}
        blockRadius={2}
      >
        <ContributionGraphCalendar
          className="no-scrollbar px-2"
          title="GitHub Contributions"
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
            {({ totalCount, year }) => (
              <div className="text-muted-foreground">
                {totalCount.toLocaleString("en")} contributions in {year} on{" "}
                <a
                  className="text-foreground link-underline"
                  href={githubProfileUrl}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
                .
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
        aria-label="Carregando contribuições"
        className="size-4 animate-spin text-muted-foreground"
      />
    </div>
  );
}
