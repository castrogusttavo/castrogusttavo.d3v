import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons-pro/core-stroke-sharp";
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, longDateOf } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { PageJsonLd, PERSON_ID } from "../../json-ld";

export const instant = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  // Com cacheComponents a lista não pode ser vazia. Sem posts, o slug abaixo
  // não existe e a página responde 404.
  if (posts.length === 0) return [{ slug: "_vazio" }];
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const { default: Post } = await import(`@/content/blog/${post.slug}.mdx`);

  return (
    <main className="mx-auto mt-25 flex w-full max-w-160 flex-col gap-8 px-4 font-sans md:flex-row md:gap-12">
      <PageJsonLd
        name={post.title}
        path={`/blog/${post.slug}`}
        entity={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          author: { "@id": PERSON_ID },
        }}
      />
      <Link
        href="/blog"
        aria-label="Voltar para o blog"
        className="h-fit w-fit self-start md:sticky md:top-25"
      >
        <Avatar className="group size-8 overflow-hidden">
          <AvatarImage
            src="/me.webp"
            alt=""
            width={96}
            height={96}
            className="size-10 group-hover:hidden"
          />
          <div className="hidden group-hover:block">
            <HugeiconsIcon icon={ArrowLeft02Icon} />
          </div>
          <AvatarFallback>
            <span aria-hidden="true">GC</span>
          </AvatarFallback>
        </Avatar>
      </Link>
      <article className="min-w-0 flex-1">
        <header className="mb-8 flex flex-col gap-2">
          <h1 className="text-2xl font-medium text-balance">{post.title}</h1>
          <time
            dateTime={post.date}
            className="text-xs font-medium text-muted-foreground"
          >
            {longDateOf(post.date)}
          </time>
        </header>
        <div className="text-muted-foreground">
          <Post />
        </div>
      </article>
    </main>
  );
}
