type WorkTocItem = { id: string; title: string };

export function WorkToc({ items }: { items: WorkTocItem[] }) {
  return (
    <nav aria-label="Capítulos" className="flex flex-col gap-4">
      <span className="text-xs font-medium uppercase tracking-[0.03em] text-muted-foreground">
        Capítulos
      </span>
      <ol className="flex flex-col gap-2 text-sm">
        {items.map((item, index) => (
          <li className="flex gap-3" key={item.id}>
            <span className="w-5 tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <a
              className="text-foreground no-underline hover:underline"
              href={`#${item.id}`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
