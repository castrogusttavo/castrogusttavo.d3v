import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

const IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Gusttavo Castro — Engenheiro Backend",
};

/**
 * O Next junta metadata de forma rasa: uma página que só define título herda o
 * `openGraph` inteiro do layout. Aqui canonical e prévia saem da própria página.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** A rota tem o próprio `opengraph-image.tsx`, que o Next aplica sozinho. */
  ownImage?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  // `images` aqui passaria por cima da imagem da rota.
  const images = ownImage ? undefined : [IMAGE];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "pt_BR",
      title: fullTitle,
      description,
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      creator: "@gustad3v",
      title: fullTitle,
      description,
      ...(images && { images }),
    },
  };
}
