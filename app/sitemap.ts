import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

// Data da última mudança de conteúdo de cada página: atualize junto com o texto.
const PAGES = [
  { path: "", lastModified: "2026-12-31" },
  { path: "/works/stratus", lastModified: "2026-12-28" },
  { path: "/works/adaptworks", lastModified: "2026-12-28" },
  { path: "/projects/nexo", lastModified: "2026-12-28" },
  { path: "/projects/lpa2v-appsec", lastModified: "2026-12-28" },
  { path: "/projects/ghp", lastModified: "2026-12-28" },
  { path: "/projects/patagochi", lastModified: "2026-12-31" },
  { path: "/skills", lastModified: "2026-12-29" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const blog = posts.length
    ? [
        { path: "/blog", lastModified: posts[0].date },
        ...posts.map(({ slug, date }) => ({
          path: `/blog/${slug}`,
          lastModified: date,
        })),
      ]
    : [];

  return [...PAGES, ...blog].map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
