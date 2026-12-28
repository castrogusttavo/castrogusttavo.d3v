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
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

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
      images: [IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@gustad3v",
      title: fullTitle,
      description,
      images: [IMAGE],
    },
  };
}
