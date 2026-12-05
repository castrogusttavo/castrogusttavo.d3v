"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  Graph,
  GraphBody,
  type GraphFrame,
  splitDash,
  textOf,
} from "@/components/ui/graph-frame";
import { formatHms, parseInstant, useGraphNow } from "@/lib/graph-clock";
import {
  fadeUp,
  type GraphPalette,
  graphViewport,
  toneClass,
} from "@/lib/graph-motion";
import { cn } from "@/lib/utils";

type GraphCountdownProps = {
  title?: string;
  /** Or write it as children. */
  to?: Date | number | string;
  done?: string;
  caption?: string;
  /** Markdown: the instant, then the caption. `2026-12-01 — until launch`. */
  children?: ReactNode;
  palette?: GraphPalette;
  corner?: string;
  frame?: GraphFrame;
  className?: string;
};

function GraphCountdown({
  title,
  to: toProp,
  done = "done",
  caption: captionProp,
  children,
  palette,
  corner,
  frame,
  className,
}: GraphCountdownProps) {
  const reduce = useReducedMotion();
  const enter = fadeUp(reduce);
  const now = useGraphNow();
  const written = splitDash(textOf(children).replace(/\s+/g, " ").trim());
  const to = toProp ?? written.label;
  const caption = captionProp ?? (written.rest || undefined);
  const target = to ? parseInstant(to) : Number.NaN;
  const remaining =
    now == null || !Number.isFinite(target) ? null : target - now;
  const finished = remaining != null && remaining <= 0;
  const value =
    remaining == null ? "00:00:00" : finished ? done : formatHms(remaining);

  return (
    <Graph title={title} className={className} corner={corner} frame={frame}>
      <GraphBody>
        <m.div
          className="flex flex-col gap-2"
          initial={reduce ? false : "hidden"}
          variants={enter}
          viewport={graphViewport}
          whileInView="show"
        >
          <p
            className={cn(
              "text-3xl tracking-tight tabular-nums sm:text-4xl",
              finished ? "text-graph-muted" : toneClass(palette, "primary"),
            )}
          >
            {value}
          </p>
          {caption ? <p className="text-graph-muted">{caption}</p> : null}
        </m.div>
        <span className="sr-only">
          {finished ? done : `remaining ${value}`}
        </span>
      </GraphBody>
    </Graph>
  );
}

export { GraphCountdown };
export type { GraphCountdownProps };
