import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";
import { MetaLink } from "@/components/meta-link";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const posts = await getPosts();

  return (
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
  );
}
