"use client";

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type Shot = { src: string; alt: string };

const SIZES = "(min-width: 960px) 928px, 100vw";

/** Duas capturas no mesmo enquadramento, divididas pelo controle abaixo. */
function BeforeAfter({
  before,
  after,
  className,
}: {
  before: Shot;
  after: Shot;
  className?: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="relative aspect-16/10 border border-(--ui-border)">
        <Image {...after} fill sizes={SIZES} className="object-cover" />
        <Image
          {...before}
          fill
          sizes={SIZES}
          className="object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
      </div>
      <Slider
        value={position}
        onValueChange={(value) => setPosition(value as number)}
      >
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Quanto do antes aparece" />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <figcaption className="flex justify-between text-xs font-medium uppercase tracking-[0.03em] text-muted-foreground">
        <span>Antes</span>
        <span>Depois</span>
      </figcaption>
    </figure>
  );
}

export { BeforeAfter };
