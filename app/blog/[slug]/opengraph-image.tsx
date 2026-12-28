import { getPost, getPostParams, longDateOf } from "@/lib/blog";
import { ogImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = "Post do blog de Gusttavo Castro";

export async function generateStaticParams() {
  return getPostParams();
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPost((await params).slug);
  if (!post) return new Response(null, { status: 404 });

  return ogImage({
    eyebrow: `Blog · ${longDateOf(post.date)}`,
    title: post.title,
  });
}
