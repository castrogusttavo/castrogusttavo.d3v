export function Tag({ tag }: { tag: string }) {
  return (
    <span className="font-mono text-muted-foreground text-sm font-medium">
      [{tag}]
    </span>
  );
}
