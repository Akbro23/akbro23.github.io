import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

export type PostMeta = {
  title: string;
  date: string;
  author: string;
  updated?: string;
  draft?: boolean;
  /** Cover on the blog page, as a path under public/. */
  image?: string;
};

// UTC so the day never shifts by timezone.
export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const dir = path.join(process.cwd(), "content/posts");

export async function getSlugs() {
  const files = await readdir(dir);
  return files.filter((f) => f.endsWith(".mdx")).map((f) => f.slice(0, -4));
}

export async function getPost(slug: string) {
  const mod = await import(`@/content/posts/${slug}.mdx`);
  // shortcut: counts every word in the source (meta, image alt text too), fine for prose posts.
  const words = (await readFile(path.join(dir, `${slug}.mdx`), "utf8")).split(/\s+/).length;
  const readingTime = `${Math.max(1, Math.round(words / 230))} min read`;
  return { slug, meta: mod.meta as PostMeta, readingTime, Content: mod.default as ComponentType };
}

export async function getPosts() {
  const posts = await Promise.all((await getSlugs()).map(getPost));
  // Drafts show in `pnpm dev` only; the built site leaves them out.
  const showDrafts = process.env.NODE_ENV !== "production";
  return posts.filter((p) => showDrafts || !p.meta.draft).sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}
