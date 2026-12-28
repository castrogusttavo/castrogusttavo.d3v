export function Tag({ tag }: { tag: string }) {
  return (
    <h2 className="font-mono text-muted-foreground text-sm font-medium">
      [{tag}]
    </h2>
  );
}
