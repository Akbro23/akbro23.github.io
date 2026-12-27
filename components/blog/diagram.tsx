"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Icon } from "@iconify/react";
import filePy from "@iconify-icons/ph/file-py";
import play from "@iconify-icons/ph/play";
import pause from "@iconify-icons/ph/pause";
import { cn } from "@/lib/utils";

export const fade = "transition-[opacity,color,background-color,border-color,box-shadow] duration-500 ease-out";
export const panel = "relative rounded-xl border border-border bg-background-light";
export const header = "flex h-11 items-center gap-2 border-b border-border px-3 text-sm font-medium text-foreground";
export const blue = "text-sky-700 dark:text-sky-300";
export const green = "text-emerald-700 dark:text-emerald-300";

/** Color of the current part; null means inactive. Every stroke is 1px. */
export type Tone = "blue" | "green" | null;

/** "plain" is active but not the current step: full strength, neutral border. */
export const panelTone = (tone: Tone | "plain") =>
  tone === "blue"
    ? "border-sky-500/60"
    : tone === "green"
      ? "border-emerald-500/60"
      : tone === null && "bg-transparent opacity-40";

/** Connectors and arrowheads draw in the text color. */
export const lineTone = (tone: Tone) =>
  tone === "blue" ? blue : tone === "green" ? green : "text-muted-foreground/40";

/** Chevron pointing down, with its tip at its center: place the center where the line ends, then rotate. */
export function Arrowhead({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className={cn("absolute size-3 -translate-1/2 overflow-visible", className)}>
      <path
        d="M1.5 1.5 6 6l4.5-4.5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Straight arrow that fills its parent's width (left, right) or height (down). */
export function Arrow({ to, className }: { to: "left" | "right" | "down"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative block bg-current", to === "down" ? "h-full w-px" : "h-px w-full", className)}
    >
      <Arrowhead
        className={cn(
          to === "down" && "top-full left-1/2",
          to === "right" && "top-1/2 left-full -rotate-90",
          to === "left" && "top-1/2 left-0 rotate-90",
        )}
      />
    </span>
  );
}

/** Loops through steps while in view, waiting on the first one until then. `durations` (ms per step) must be a stable reference. */
export function useDiagramSteps(durations: number[]) {
  const ref = useRef<HTMLElement>(null);
  // A band around the middle of the screen, not a visible share: a tall diagram on a phone may never reach one.
  const inView = useInView(ref, { margin: "-15% 0px -40% 0px" });
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [step, setStep] = useState(0);

  // The last step shows everything, so it works as a still. Set after hydration, as the server can't know the preference.
  useEffect(() => {
    if (!reducedMotion) return;
    const frame = requestAnimationFrame(() => setStep(durations.length - 1));
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, durations]);

  useEffect(() => {
    if (!playing || !inView || reducedMotion) return;
    const timer = setTimeout(() => setStep((step + 1) % durations.length), durations[step]);
    return () => clearTimeout(timer);
  }, [step, playing, inView, reducedMotion, durations]);

  /** Replays from `start`, or shows `end` as a still when motion is reduced. */
  const goTo = (start: number, end: number) => {
    setStep(reducedMotion ? end : start);
    setPlaying(true);
  };

  return { ref, step, playing, toggle: () => setPlaying(!playing), goTo };
}

/** One-line source file, with a folded corner. */
export function SourceFile({
  name,
  code,
  active,
  className,
}: {
  name: string;
  code: string;
  active: boolean;
  className?: string;
}) {
  return (
    <div className={cn(panel, fade, panelTone(active ? "plain" : null), className)}>
      <svg aria-hidden viewBox="0 0 24 24" className="absolute -top-px -right-px size-6">
        <path d="M0 0H24V24Z" className="fill-background-dark" />
        <path
          d="M1 1V18a5 5 0 0 0 5 5H23Z"
          className="fill-background-dark stroke-border"
        />
      </svg>
      <div className={header}>
        <Icon icon={filePy} aria-hidden className={cn("size-5", blue)} />
        {name}
      </div>
      <div className="flex gap-4 px-3 py-3 font-mono text-xs leading-7">
        <span aria-hidden className="text-muted-foreground/60">1</span>
        <span className="whitespace-pre text-foreground/80">{code}</span>
      </div>
    </div>
  );
}

/** Left-aligned, in a block centered under the diagram. One line per sentence from sm up keeps that block snug. */
export function DiagramCaption({
  playing,
  onToggle,
  sentences,
}: {
  playing: boolean;
  onToggle: () => void;
  sentences: string[];
}) {
  return (
    <figcaption className="mx-auto mt-5 w-fit max-w-xl text-sm text-balance text-muted-foreground">
      {sentences.map((sentence, i) => (
        <span key={sentence} className="sm:block">
          {sentence}{" "}
          {i === sentences.length - 1 && (
            <button
              type="button"
              onClick={onToggle}
              aria-label={playing ? "Pause animation" : "Play animation"}
              className="ml-1 inline-flex size-6 cursor-pointer items-center justify-center rounded align-middle hover:text-foreground motion-reduce:hidden"
            >
              <Icon icon={playing ? pause : play} aria-hidden className="size-4" />
            </button>
          )}
        </span>
      ))}
    </figcaption>
  );
}
