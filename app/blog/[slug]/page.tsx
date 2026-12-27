import type { Metadata } from "next";
import Link from "next/link";
import * as motion from "motion/react-client";
import { Icon } from "@iconify/react";
import calendarIcon from "@iconify-icons/ph/calendar-blank";
import clockIcon from "@iconify-icons/ph/clock";
import { formatDate, getPost, getPosts } from "@/lib/posts";

const ease = [0.16, 1, 0.3, 1] as const;

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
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
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease }}
        className="mb-12 mt-10"
      >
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
      </motion.header>
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.15 }}
        className="prose prose-base prose-neutral max-w-none font-sans dark:prose-invert prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-tight prose-code:font-normal prose-code:before:content-none prose-code:after:content-none [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-foreground/[0.07] [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 prose-pre:font-normal [&_.expressive-code]:my-8 prose-blockquote:font-normal [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none prose-img:rounded-xl lg:prose-img:-mx-24 lg:prose-img:w-[calc(100%+12rem)] lg:prose-img:max-w-none">
        <Content />
      </motion.article>
    </main>
  );
}
