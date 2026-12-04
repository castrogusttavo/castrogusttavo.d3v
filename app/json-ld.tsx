import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/_me@2x.png`,
      jobTitle: "Engenheiro Backend",
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
      sameAs: SOCIAL_PROFILES,
      worksFor: {
        "@type": "Organization",
        name: "Stratus",
        url: "https://stratustelecom.com.br",
      },
      alumniOf: {
        "@type": "Organization",
        name: "Adaptworks",
        url: "https://adapt.works",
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
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD with "<" escaped
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
