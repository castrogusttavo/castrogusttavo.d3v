import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";
import { MetaLink } from "@/components/meta-link";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { JsonLd, PERSON_ID } from "./json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "ProfilePage",
            url: SITE_URL,
            inLanguage: "pt-BR",
            mainEntity: { "@id": PERSON_ID },
          },
        ]}
      />
      <HomeContent
        hasPosts={posts.length > 0}
        nexoLink={
          <MetaLink
            href="https://nexopm.com"
            label="Nexo"
            previewImage="/nexo-preview.webp"
            className="font-medium text-foreground no-underline hover:underline"
          />
        }
      />
    </>
  );
}
