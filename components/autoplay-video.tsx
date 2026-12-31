"use client";

import { useEffect, useRef } from "react";

type AutoplayVideoProps = {
  src: string;
  captions: string;
  poster: string;
  label: string;
  width: number;
  height: number;
};

/**
 * Toca sozinho e com som, sem controles à vista: clicar no vídeo pausa ou
 * retoma. O navegador barra o som de quem abre a página direto; aí ele começa
 * mudo e o som entra na primeira interação com a página.
 */
export function AutoplayVideo({
  src,
  captions,
  poster,
  label,
  width,
  height,
}: AutoplayVideoProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const controller = new AbortController();
    const { signal } = controller;

    const unmute = (event: Event) => {
      // Tecla como Esc não conta como interação, e o navegador pausaria o vídeo.
      if (navigator.userActivation?.hasBeenActive === false) return;
      document.removeEventListener("pointerup", unmute);
      document.removeEventListener("keydown", unmute);
      // No próprio vídeo, quem liga o som é o clique do botão.
      if (buttonRef.current?.contains(event.target as Node)) return;
      video.muted = false;
    };

    video.muted = false;
    video.play().catch((error: DOMException) => {
      if (signal.aborted || error.name !== "NotAllowedError") return;
      video.muted = true;
      video.play().catch(() => {});
      document.addEventListener("pointerup", unmute, { signal });
      document.addEventListener("keydown", unmute, { signal });
    });

    // O Next guarda a página escondida ao navegar: sem isto o som continuaria.
    return () => {
      controller.abort();
      video.pause();
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      video.play().catch(() => {});
    } else if (video.muted) {
      video.muted = false;
    } else {
      video.pause();
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      onClick={toggle}
      className="block w-full border border-(--ui-border) outline-offset-2 outline-ring focus-visible:outline-2"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        width={width}
        height={height}
        playsInline
        preload="none"
        className="aspect-video h-auto w-full"
      >
        <track
          kind="captions"
          src={captions}
          srcLang="pt-BR"
          label="Português"
        />
      </video>
    </button>
  );
}
