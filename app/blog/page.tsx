import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@iconify/react";
import calendarIcon from "@iconify-icons/ph/calendar-blank";
import clockIcon from "@iconify-icons/ph/clock";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <main className="mx-auto w-full max-w-[42rem] px-4 pb-24 pt-24 font-serif sm:px-6 sm:pt-32">
      <h1 className="mb-12 text-4xl font-light tracking-tight sm:text-5xl">Blog</h1>
      <ul className="flex flex-col gap-10">
        {posts.map(({ slug, meta, readingTime }) => (
          <li key={slug}>
            <Link href={`/blog/${slug}`} className="group block">
              <p className="flex flex-wrap gap-x-3 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Icon icon={calendarIcon} aria-hidden className="size-3.5" />
                  <time dateTime={meta.date}>{formatDate(meta.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icon icon={clockIcon} aria-hidden className="size-3.5" />
                  {readingTime}
                </span>
              </p>
              <h2 className="mt-1 text-2xl font-medium tracking-tight group-hover:underline group-hover:underline-offset-4">
                {meta.title}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
