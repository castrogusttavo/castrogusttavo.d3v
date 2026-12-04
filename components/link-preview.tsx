"use client";

import { PreviewCard } from "@base-ui/react/preview-card";
import Image from "next/image";

type LinkPreviewProps = {
  href: string;
  label: string;
  image: string;
  className?: string;
};

export function LinkPreview({
  href,
  label,
  image,
  className,
}: LinkPreviewProps) {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className ?? "text-foreground underline underline-offset-4"}
      >
        {label}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner sideOffset={10} align="start" className="z-50">
          <PreviewCard.Popup className="w-80 overflow-hidden rounded-xl border border-border bg-popover shadow-lg transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0">
            <Image
              src={image}
              alt={`Prévia de ${label}`}
              width={640}
              height={360}
              className="aspect-video w-full object-cover"
            />
            <p className="px-3 py-2 text-xs text-muted-foreground">{label}</p>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
