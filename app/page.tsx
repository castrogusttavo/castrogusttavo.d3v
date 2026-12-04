import { HomeContent } from "@/components/home-content";
import { MetaLink } from "@/components/meta-link";

export default function Home() {
  return (
    <HomeContent
      nexoLink={
        <MetaLink
          href="https://nexopm.com"
          label="Nexo"
          className="font-medium text-foreground no-underline hover:underline"
        />
      }
    />
  );
}
