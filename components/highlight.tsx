"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** O mesmo tempo da transição em `globals.css`. */
const DURATION = 700;

/** Quando o próximo destaque pode começar: é o que faz um esperar o outro. */
let nextStart = 0;

/** Trecho em destaque: o fundo cresce quando aparece na tela. */
export function Highlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const now = performance.now();
        const start = Math.max(now, nextStart);
        nextStart = start + DURATION;
        element.style.transitionDelay = `${start - now}ms`;
        element.dataset.on = "";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <mark ref={ref} data-highlight="">
      {children}
    </mark>
  );
}
