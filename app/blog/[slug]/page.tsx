import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@iconify/react";
import calendarIcon from "@iconify-icons/ph/calendar-blank";
import clockIcon from "@iconify-icons/ph/clock";
import { formatDate, getPost, getSlugs } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { meta } = await getPost((await params).slug);
  return {
    title: `${meta.title}`,
    authors: [{ name: meta.author }],
  };
}

export default async function PostPage({ params }: Props) {
  const { meta, readingTime, Content } = await getPost((await params).slug);
  return (
    <main className="mx-auto w-full max-w-[42rem] px-4 pb-24 pt-24 font-serif sm:px-6 sm:pt-32">
      <Link
        href="/blog"
        className="font-mono text-xs text-muted-foreground hover:text-foreground"
      >
        ← Blog
      </Link>
      <header className="mb-12 mt-10">
        <h1 className="text-balance text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
          {meta.title}
        </h1>
        <div className="mt-6 flex flex-col gap-1 font-mono text-xs text-muted-foreground">
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <Icon icon={calendarIcon} aria-hidden className="size-3.5" />
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon icon={clockIcon} aria-hidden className="size-3.5" />
              {readingTime}
            </span>
            {meta.updated && (
              <span>
                Updated <time dateTime={meta.updated}>{formatDate(meta.updated)}</time>
              </span>
            )}
          </p>
          <p>by {meta.author}</p>
        </div>
      </header>
      <article className="prose prose-lg prose-neutral max-w-none font-sans dark:prose-invert prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-tight prose-code:font-normal prose-pre:font-normal prose-blockquote:font-normal prose-img:rounded-xl lg:prose-img:-mx-24 lg:prose-img:w-[calc(100%+12rem)] lg:prose-img:max-w-none">
        <Content />
      </article>
    </main>
  );
}
