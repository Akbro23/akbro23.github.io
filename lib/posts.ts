import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

export type PostMeta = { title: string; date: string; description: string; author: string; updated?: string };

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
  return { slug, meta: mod.meta as PostMeta, Content: mod.default as ComponentType };
}

export async function getPosts() {
  const posts = await Promise.all((await getSlugs()).map(getPost));
  return posts.sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}
