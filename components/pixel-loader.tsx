// Ordem em que os pixels acendem: uma volta pela borda de uma grade 3x3.
const PIXELS = [
  { id: "a", step: 0 },
  { id: "b", step: 1 },
  { id: "c", step: 2 },
  { id: "d", step: 7 },
  { id: "e", step: null },
  { id: "f", step: 3 },
  { id: "g", step: 6 },
  { id: "h", step: 5 },
  { id: "i", step: 4 },
];

/** Carregando em pixels, em tons de cinza. Decorativo: o texto ao lado avisa. */
export function PixelLoader({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 grid-cols-[repeat(3,6px)] gap-px ${className}`}
    >
      {PIXELS.map(({ id, step }) => (
        <span
          key={id}
          className={`size-1.5 ${
            step === null
              ? "bg-foreground/10"
              : "animate-pixel bg-foreground motion-reduce:animate-none motion-reduce:opacity-60"
          }`}
          style={
            step === null ? undefined : { animationDelay: `${step * 100}ms` }
          }
        />
      ))}
    </span>
  );
}
