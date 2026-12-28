import { readdirSync } from "node:fs";
import path from "node:path";

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** "AAAA-MM-DD". */
  date: string;
};

const DIRECTORY = path.join(process.cwd(), "content/blog");

/**
 * Todo `.mdx` de `content/blog` é um post, do mais novo para o mais antigo.
 * Cada um exporta `post` com título, descrição e data. Arquivo que começa com
 * `_` é rascunho e fica de fora.
 */
export async function getPosts(): Promise<Post[]> {
  const files = readdirSync(DIRECTORY).filter(
    (file) => file.endsWith(".mdx") && !file.startsWith("_"),
  );

  const posts = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { post } = await import(`@/content/blog/${slug}.mdx`);
      if (!post) throw new Error(`Falta o "export const post" em ${file}`);
      return { slug, ...post } as Post;
    }),
  );

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug);
}

export async function getPostParams() {
  const posts = await getPosts();
  // Com cacheComponents a lista não pode ser vazia. Sem posts, o slug abaixo
  // não existe e a rota responde 404.
  if (posts.length === 0) return [{ slug: "_vazio" }];
  return posts.map(({ slug }) => ({ slug }));
}

/** "2026-12-27" vira "12/2026". */
export function monthOf(date: string) {
  const [year, month] = date.split("-");
  return `${month}/${year}`;
}

/** "2026-12-27" vira "27 de dezembro de 2026". */
export function longDateOf(date: string) {
  return new Date(date).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    // A data não tem hora: em UTC ela não volta um dia no fuso do Brasil.
    timeZone: "UTC",
  });
}
