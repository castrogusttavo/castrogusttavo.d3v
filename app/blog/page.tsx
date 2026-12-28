import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
} from "@hugeicons-pro/core-stroke-sharp";
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, monthOf } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPosts();
  return {
    ...pageMetadata({
      title: "Blog",
      description: "Textos de Gusttavo Castro, engenheiro backend.",
      path: "/blog",
    }),
    // Página vazia não vai pro índice de busca.
    ...(posts.length === 0 && { robots: { index: false, follow: true } }),
  };
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main className="max-w-120 mx-auto w-full mt-25 px-4 md:px-0 flex gap-12 font-sans">
      <Link href="/" className="sticky top-25 h-fit self-start">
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
      <h1 className="sr-only">Blog</h1>
      <ul className="w-full flex-1 space-y-6">
        {posts.length === 0 ? (
          <li className="text-sm text-muted-foreground">
            Nenhum post publicado ainda.
          </li>
        ) : null}
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group w-full flex justify-between no-underline"
            >
              <div className="flex flex-col gap-1">
                <h2 className="flex items-center gap-1 font-medium group-hover:text-primary/80">
                  {post.title}
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="size-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  />
                </h2>
                <p className="text-sm text-muted-foreground">
                  {post.description}
                </p>
              </div>
              <span className="text-muted-foreground text-xs font-medium">
                {monthOf(post.date)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
