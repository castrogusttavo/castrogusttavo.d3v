"use client";

import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ui-sdk/react/carousel";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";

export type WorkSlide = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

type WorkCarouselProps = {
  label: string;
  slides: WorkSlide[];
  priority?: boolean;
};

export function WorkCarousel({ label, slides, priority }: WorkCarouselProps) {
  return (
    <Carousel
      aria-label={label}
      loop
      defaultPlaying
      interval={5000}
      className="max-w-none"
    >
      <CarouselPrevious aria-label="Imagem anterior">
        <ChevronLeft />
      </CarouselPrevious>
      <CarouselViewport>
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.src}>
              <Dialog>
                <DialogTrigger
                  aria-label={`Ampliar imagem: ${slide.title}`}
                  className="block h-auto w-full cursor-zoom-in rounded-xl border-0 p-0"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    preload={priority && index === 0}
                    fetchPriority={priority && index === 0 ? "high" : undefined}
                    sizes="(min-width: 640px) 560px, 100vw"
                    className="h-auto w-full rounded-xl border border-border"
                  />
                </DialogTrigger>
                <DialogBackdrop />
                <DialogContent className="w-[min(96vw,1500px)] max-w-none gap-0 p-2">
                  <DialogTitle className="sr-only">{slide.title}</DialogTitle>
                  <DialogDescription className="sr-only">
                    {slide.alt}
                  </DialogDescription>
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    sizes="96vw"
                    quality={100}
                    className="h-auto max-h-[calc(100dvh-1rem-2px)] w-full rounded-lg object-contain"
                  />
                  <DialogClose
                    aria-label="Fechar"
                    className="absolute top-4 right-4 size-9 rounded-full bg-background/80 p-0 backdrop-blur"
                  >
                    <X className="size-4" />
                  </DialogClose>
                </DialogContent>
              </Dialog>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselNext aria-label="Próxima imagem">
        <ChevronRight />
      </CarouselNext>
      <CarouselIndicatorGroup aria-label={`Escolher imagem de ${label}`}>
        {slides.map((slide, index) => (
          <CarouselIndicator
            key={slide.src}
            page={index + 1}
            aria-label={slide.title}
          />
        ))}
      </CarouselIndicatorGroup>
    </Carousel>
  );
}
