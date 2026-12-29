"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Github01Icon,
  Linkedin01Icon,
  NewTwitterIcon,
} from "@hugeicons-pro/core-solid-sharp";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const links = [
  {
    href: "https://x.com/gustad3v",
    label: "X",
    icon: NewTwitterIcon,
  },
  {
    href: "https://linkedin.com/in/castrogusttavo",
    label: "LinkedIn",
    icon: Linkedin01Icon,
  },
  {
    href: "https://github.com/castrogusttavo",
    label: "GitHub",
    icon: Github01Icon,
  },
];

// O rodapé acompanha a largura da coluna de cada página.
function widthFor(pathname: string) {
  if (["/", "/blog", "/skills"].includes(pathname)) return "max-w-120 md:px-0";
  return pathname.startsWith("/blog/") ? "max-w-160" : "max-w-240";
}

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer
      className={cn(
        "mx-auto mt-auto flex w-full items-center justify-between px-4 pt-18 pb-4 font-sans text-xs font-normal text-muted-foreground",
        widthFor(pathname),
      )}
    >
      <pre>© 2026 Gusttavo Castro</pre>
      <div className="flex items-center gap-1.5">
        {links.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground no-underline hover:text-foreground"
          >
            <HugeiconsIcon icon={icon} size={16} />
          </Link>
        ))}
      </div>
    </footer>
  );
}
