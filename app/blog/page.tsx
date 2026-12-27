import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { Icon } from "@iconify/react";
import calendarIcon from "@iconify-icons/ph/calendar-blank";
import clockIcon from "@iconify-icons/ph/clock";
import { formatDate, getPosts } from "@/lib/posts";

const ease = [0.16, 1, 0.3, 1] as const;

export const metadata: Metadata = { title: "Blog" };

// Three-column bento: rows alternate 2+1 and 1+2, and a lone last post fills its row.
const span = (i: number, count: number) => {
  if (i % 2 === 0 && i === count - 1) return "lg:col-span-3";
  return i % 4 === 0 || i % 4 === 3 ? "lg:col-span-2" : "";
};

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <main className="mx-auto w-full max-w-[42rem] px-4 pb-24 pt-24 font-serif sm:px-6 sm:pt-32 lg:max-w-5xl">
      <h1 className="mb-12 text-4xl font-light tracking-tight sm:text-5xl">Blog</h1>
      <ul className="flex flex-col gap-10 lg:grid lg:auto-rows-[26rem] lg:grid-cols-3 lg:gap-5">
        {posts.map(({ slug, meta, readingTime }, i) => (
          <motion.li
            key={slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.08 }}
            className={span(i, posts.length)}
          >
            <Link
              href={`/blog/${slug}`}
              className="group flex items-center gap-5 lg:h-full lg:flex-col lg:items-stretch lg:gap-0 lg:overflow-hidden lg:rounded-lg lg:border lg:border-border lg:bg-background-light lg:transition-[border-color,box-shadow] lg:duration-500 lg:hover:border-foreground/30 lg:hover:shadow-xl"
            >
              {meta.image && (
                <>
                  <Image
                    src={meta.image}
                    alt=""
                    width={96}
                    height={96}
                    className="size-20 shrink-0 rounded-lg object-cover sm:size-24 lg:hidden"
                  />
                  <div className="relative hidden min-h-0 flex-1 overflow-hidden lg:block">
                    <Image
                      src={meta.image}
                      alt=""
                      fill
                      className="object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
                    />
                  </div>
                </>
              )}
              <div className="lg:mt-auto lg:p-5">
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
                <h2 className="mt-1 text-2xl font-medium tracking-tight group-hover:underline group-hover:underline-offset-4 lg:group-hover:no-underline">
                  {meta.title}
                </h2>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </main>
  );
}
