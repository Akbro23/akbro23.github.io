"use client";

import { Icon } from "@iconify/react";
import folder from "@iconify-icons/ph/folder";
import gearSix from "@iconify-icons/ph/gear-six";
import packageIcon from "@iconify-icons/ph/package";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/lib/utils";
import {
  Arrow,
  Arrowhead,
  blue,
  DiagramCaption,
  fade,
  green,
  header,
  lineTone,
  panel,
  panelTone,
  SourceFile,
  type Tone,
  useDiagramSteps,
} from "./diagram";

// First run: 0 ask, 1 compile, 2 save, 3 code object. Second run: 4 ask, 5 load, 6 code object.
const durations = [2000, 1800, 1800, 2200, 2000, 1800, 2800];

const body = "px-3 pb-3 text-xs leading-5 text-foreground/80";
const runs = [
  { value: "first" as const, label: "First run" },
  { value: "second" as const, label: "Second run" },
];
// Top-down by default, left to right on lg. The connectors are borders that end at the
// centers of the two branch cards: 25% in, minus a quarter of the gap (gap-12).
const split = {
  stem: "top-0 left-1/2 h-[calc(1.5rem+1px)] border-l lg:top-1/2 lg:left-0 lg:h-0 lg:w-[calc(1.5rem+1px)] lg:border-t lg:border-l-0",
  no: "top-6 right-1/2 bottom-0 left-[calc(25%-0.75rem)] rounded-tl-lg border-t border-l lg:top-[calc(25%-0.75rem)] lg:right-0 lg:bottom-1/2 lg:left-6",
  yes: "top-6 right-[calc(25%-0.75rem)] bottom-0 left-1/2 rounded-tr-lg border-t border-r lg:top-1/2 lg:right-0 lg:bottom-[calc(25%-0.75rem)] lg:left-6 lg:rounded-tr-none lg:rounded-bl-lg lg:border-t-0 lg:border-r-0 lg:border-b lg:border-l",
};
const merge = {
  no: "top-0 right-1/2 bottom-6 left-[calc(25%-0.75rem)] rounded-bl-lg border-b border-l lg:top-[calc(25%-0.75rem)] lg:right-6 lg:bottom-1/2 lg:left-0 lg:rounded-tr-lg lg:rounded-bl-none lg:border-t lg:border-r lg:border-b-0 lg:border-l-0",
  yes: "top-0 right-[calc(25%-0.75rem)] bottom-6 left-1/2 rounded-br-lg border-r border-b lg:top-1/2 lg:right-6 lg:bottom-[calc(25%-0.75rem)] lg:left-0",
  stem: "bottom-0 left-1/2 h-[calc(1.5rem+1px)] border-l lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-auto lg:h-0 lg:w-[calc(1.5rem+1px)] lg:border-t lg:border-l-0",
};

export default function PycCache() {
  const { ref, step, playing, toggle, goTo } = useDiagramSteps(durations);

  const secondRun = step >= 4;
  const runTone = secondRun ? "green" : "blue";
  const no: Tone = step >= 1 && step <= 3 ? "blue" : null;
  const saving: Tone = step === 2 || step === 3 ? "blue" : null;
  const yes: Tone = step >= 5 ? "green" : null;
  const done: Tone = step === 3 || step === 6 ? runTone : null;
  const saved = step >= 2;

  const line = (tone: Tone) => cn("absolute border-current", fade, lineTone(tone));
  const label = (tone: Tone) => cn("absolute top-0 text-xs", fade, tone ? lineTone(tone) : "text-muted-foreground");

  return (
    <figure ref={ref} className="not-prose mx-auto my-14 max-w-lg font-sans lg:-mx-24 lg:max-w-none">
      <SegmentedControl
        label="Run to show"
        options={runs}
        value={secondRun ? "second" : "first"}
        onSelect={(run) => (run === "second" ? goTo(4, 6) : goTo(0, 3))}
        className="mx-auto mb-6"
      />

      <div className="lg:flex lg:items-center">
        <SourceFile name="main.py" code="import utils" active className="mx-auto max-w-xs lg:mx-0 lg:w-40 lg:shrink-0" />
        <div aria-hidden className={cn("mx-auto h-6 w-px bg-current lg:mx-0 lg:h-px lg:w-6 lg:shrink-0", lineTone(null))} />
        <div
          className={cn(
            "mx-auto w-fit rounded-full border border-border bg-background-light px-4 py-2 text-sm text-foreground lg:mx-0 lg:w-34 lg:shrink-0 lg:rounded-2xl lg:text-center lg:text-balance",
            fade,
            panelTone(step === 0 || step === 4 ? "blue" : "plain"),
          )}
        >
          Is there an up-to-date .pyc file?
        </div>

        <div className="relative h-14 lg:h-auto lg:w-18 lg:shrink-0 lg:self-stretch">
          <span aria-hidden className={cn(line(no ?? yes), split.stem)} />
          <span aria-hidden className={cn(line(no), split.no)}>
            <Arrowhead className="top-full left-[-0.5px] lg:top-[-0.5px] lg:left-full lg:-rotate-90" />
          </span>
          <span aria-hidden className={cn(line(yes), split.yes)}>
            <Arrowhead className="top-full left-[calc(100%+0.5px)] lg:top-[calc(100%+0.5px)] lg:left-full lg:-rotate-90" />
          </span>
          <span className={cn(label(no), "left-[calc(25%-0.75rem)] ml-3 lg:top-[calc(25%-0.75rem)] lg:left-8 lg:ml-0 lg:-translate-y-[calc(100%+2px)]")}>No</span>
          <span className={cn(label(yes), "right-[calc(25%-0.75rem)] mr-3 lg:top-auto lg:right-auto lg:bottom-[calc(25%-0.75rem)] lg:left-8 lg:mr-0 lg:-translate-y-0.5")}>Yes</span>
        </div>

        <div className="relative grid grid-cols-2 gap-12 lg:min-w-0 lg:flex-1 lg:grid-cols-1 lg:grid-rows-2">
          <div className={cn(panel, fade, panelTone(no))}>
            <div className={cn(header, "border-b-0")}>
              <Icon icon={gearSix} aria-hidden className={cn("size-5 shrink-0", blue)} />
              Compile
            </div>
            <div className={cn(body, "font-mono")}>utils.py</div>
          </div>

          <div className={cn(panel, fade, panelTone(yes ?? (saving && "plain")))}>
            <div className={cn(header, "border-b-0")}>
              <Icon icon={folder} aria-hidden className={cn("size-5 shrink-0", green)} />
              <span className="font-mono text-xs">__pycache__</span>
            </div>
            <div className={cn(body, "grid font-mono")}>
              <span className={cn("[grid-area:1/1]", fade, saved && "opacity-0")}>empty</span>
              <span className={cn("wrap-anywhere [grid-area:1/1]", fade, !saved && "opacity-0")}>
                utils.
                <wbr />
                cpython-313.pyc
              </span>
            </div>
          </div>

          <div
            className={cn(
              "absolute top-1/2 left-1/2 flex w-12 -translate-x-1/2 -translate-y-[calc(50%+0.5rem)] flex-col items-center text-xs lg:hidden",
              fade,
              lineTone(saving),
            )}
          >
            <span className={cn(!saving && "text-muted-foreground")}>save</span>
            <span className="mt-1 w-full px-1.5">
              <Arrow to="right" />
            </span>
          </div>
          <div
            className={cn(
              "absolute top-1/2 left-1/2 hidden h-12 -translate-y-1/2 items-center gap-2 py-1.5 text-xs lg:flex",
              fade,
              lineTone(saving),
            )}
          >
            <Arrow to="down" />
            <span className={cn(!saving && "text-muted-foreground")}>save</span>
          </div>
        </div>

        <div aria-hidden className="relative h-12 lg:h-auto lg:w-14 lg:shrink-0 lg:self-stretch">
          <span className={cn(line(step === 3 ? "blue" : null), merge.no)} />
          <span className={cn(line(step === 6 ? "green" : null), merge.yes)} />
          <span className={cn(line(done), merge.stem)}>
            <Arrowhead className="top-full left-[-0.5px] lg:top-[-0.5px] lg:left-full lg:-rotate-90" />
          </span>
        </div>

        <div className={cn(panel, "mx-auto max-w-xs lg:mx-0 lg:w-40 lg:shrink-0", fade, panelTone(done && "plain"))}>
          <div className={cn(header, "border-b-0")}>
            <Icon icon={packageIcon} aria-hidden className={cn("size-5", blue)} />
            Code object
          </div>
          <div className={cn(body, "text-sm")}>Ready for the VM</div>
        </div>
      </div>

      <DiagramCaption
        playing={playing}
        onToggle={toggle}
        sentences={[
          "On the first run, Python compiles the module and saves the result.",
          "On the next run, it loads the saved file and skips compiling.",
        ]}
      />
    </figure>
  );
}
