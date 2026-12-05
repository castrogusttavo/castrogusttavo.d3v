import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { MetaLink } from "@/components/meta-link";
import { GraphFrameProvider } from "@/components/ui/graph-frame";

type WorkMeta = {
  label: string;
  value: string;
  href?: string;
  previewFrom?: string;
  previewImage?: string;
};

type WorkPageProps = {
  title: string;
  lead: string;
  meta: WorkMeta[];
  metaPosition?: "top" | "end";
  children: ReactNode;
};

export function WorkPage({
  title,
  lead,
  meta,
  metaPosition = "top",
  children,
}: WorkPageProps) {
  const metaList = (
    <dl className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-3.5">
      {meta.map(({ label, value, href, previewFrom, previewImage }) => (
        <Fragment key={label}>
          <dt className="text-xs font-medium uppercase tracking-[0.03em] text-foreground">
            {label}
          </dt>
          <dd className="text-sm text-muted-foreground">
            {href ? (
              <MetaLink
                href={href}
                label={value}
                previewFrom={previewFrom}
                previewImage={previewImage}
              />
            ) : (
              value
            )}
          </dd>
        </Fragment>
      ))}
    </dl>
  );

  return (
    <main className="mx-auto mt-25 flex w-full max-w-160 flex-col gap-14 px-4 pb-16 font-sans">
      <header className="flex flex-col gap-8">
        <Link
          href="/"
          className="flex w-fit items-center gap-2 text-sm font-medium text-foreground no-underline"
        >
          <Image
            src="/me.webp"
            alt="Gusttavo Castro"
            width={96}
            height={96}
            className="size-6 rounded-full"
          />
          Gusttavo Castro
        </Link>
        <div className="flex flex-col gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.03em] text-muted-foreground">
            Case
          </span>
          <h1 className="text-2xl font-medium text-foreground">{title}</h1>
        </div>
        <p className="text-sm text-balance text-foreground">{lead}</p>
        {metaPosition === "top" ? metaList : null}
      </header>
      <GraphFrameProvider frame="none">{children}</GraphFrameProvider>
      {metaPosition === "end" ? (
        <footer className="flex flex-col gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.03em] text-muted-foreground">
            Ficha
          </span>
          {metaList}
        </footer>
      ) : null}
    </main>
  );
}

export function WorkSection({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-5">
      <h2 className="text-sm font-medium text-foreground">{title}</h2>
      <div className="flex flex-col gap-5 text-sm text-balance text-muted-foreground">
        {children}
      </div>
    </section>
  );
}
