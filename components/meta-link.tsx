import Link from "next/link";
import { LinkPreview } from "@/components/link-preview";
import { getOgImage } from "@/lib/og-image";

export async function MetaLink({
  href,
  label,
  previewFrom = href,
  previewImage,
  className,
}: {
  href: string;
  label: string;
  previewFrom?: string;
  previewImage?: string;
  className?: string;
}) {
  const image = previewImage ?? (await getOgImage(previewFrom));

  if (image)
    return (
      <LinkPreview
        href={href}
        label={label}
        image={image}
        className={className}
      />
    );

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? "text-foreground underline underline-offset-4"}
    >
      {label}
    </Link>
  );
}
