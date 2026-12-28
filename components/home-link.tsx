import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons-pro/core-stroke-sharp";

/** Foto e nome que levam à home. */
export function HomeLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex w-fit items-center gap-2 text-sm font-medium text-foreground no-underline",
        className,
      )}
    >
      <Avatar className="group size-8 overflow-hidden">
        <AvatarImage
          src="/me.webp"
          alt=""
          width={96}
          height={96}
          className="size-10 group-hover:hidden"
        />
        <div className="hidden group-hover:block">
          <HugeiconsIcon icon={ArrowLeft02Icon} />
        </div>
        <AvatarFallback>
          <span aria-hidden="true">GC</span>
        </AvatarFallback>
      </Avatar>
      Gusttavo Castro
    </Link>
  );
}
