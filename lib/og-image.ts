import { cacheLife } from "next/cache";

const metaContent = (html: string, property: string) => {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const name = tag.match(/(?:property|name)=["']([^"']*)["']/i)?.[1];
    if (name === property) return tag.match(/content=["']([^"']*)["']/i)?.[1];
  }
};

export async function getOgImage(url: string): Promise<string | null> {
  "use cache";
  cacheLife("days");

  try {
    const page = await fetch(url);
    if (!page.ok) return null;
    const html = await page.text();
    const image =
      metaContent(html, "og:image") ?? metaContent(html, "twitter:image");
    return image ? new URL(image, page.url).toString() : null;
  } catch {
    return null;
  }
}
