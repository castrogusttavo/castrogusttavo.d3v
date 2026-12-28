import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";
import { MetaLink } from "@/components/meta-link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <HomeContent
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
