import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;

const siteGraph = [
  {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    alternateName: "castrogusttavo",
    url: SITE_URL,
    image: `${SITE_URL}/me.webp`,
    jobTitle: "Engenheiro Backend",
    description: SITE_DESCRIPTION,
    sameAs: SOCIAL_PROFILES,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    worksFor: {
      "@type": "Organization",
      name: "Stratus",
      url: "https://stratustelecom.com.br",
    },
    knowsAbout: [
      "Engenharia de backend",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "AWS S3",
      "Docker",
      "BullMQ",
      "APIs",
      "SaaS",
      "Inteligência artificial",
    ],
  },
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "pt-BR",
    publisher: { "@id": PERSON_ID },
  },
];

export function JsonLd({ graph = siteGraph }: { graph?: object[] }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD with "<" escaped
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Trilha início > página, mais o que a página descreve. */
export function PageJsonLd({
  name,
  path,
  entity,
}: {
  name: string;
  path: string;
  entity: object;
}) {
  const url = `${SITE_URL}${path}`;

  return (
    <JsonLd
      graph={[
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: SITE_NAME,
              item: SITE_URL,
            },
            { "@type": "ListItem", position: 2, name, item: url },
          ],
        },
        { url, inLanguage: "pt-BR", ...entity },
      ]}
    />
  );
}
