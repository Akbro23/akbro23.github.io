"use client";

import { Icon } from "@iconify/react";
import packageIcon from "@iconify-icons/ph/package";
import cpu from "@iconify-icons/ph/cpu";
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
  useDiagramSteps,
} from "./diagram";

// CPython 3.13 bytecode for print("Hello"), minus the module's RESUME and RETURN_CONST.
const bytecode = ["LOAD_NAME print", "PUSH_NULL", "LOAD_CONST 'Hello'", "CALL 1", "POP_TOP"];

// Step 0: source. Step 1: compile. Then one step per instruction, with a pause at the end.
const durations = [1500, 2200, ...bytecode.map((_, i) => (i === bytecode.length - 1 ? 2500 : 1200))];

export default function PythonExecution() {
  const { ref, step, playing, toggle } = useDiagramSteps(durations);

  const current = step - 2;
  const running = current >= 0;

  return (
    <figure ref={ref} className="not-prose my-14 font-sans lg:-mx-16">
      <div className="mx-auto grid max-w-xs md:max-w-none md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)_4rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)_5rem_minmax(0,1fr)]">
        <SourceFile name="main.py" code={'print("Hello")'} active={!running} />

        <div
          className={cn(
            "flex h-10 items-center justify-center gap-1.5 text-sm md:h-auto md:flex-col md:gap-0 md:px-1 md:pb-5",
            fade,
            lineTone(step === 1 ? "blue" : null),
          )}
        >
          <span className={cn(step !== 1 && "text-muted-foreground")}>compile</span>
          <span className="ml-1.5 flex h-5 md:hidden">
            <Arrow to="down" />
          </span>
          <span className="mt-1 hidden w-full px-1 md:block">
            <Arrow to="right" />
          </span>
        </div>

        <div className={cn(panel, fade, panelTone(step < 1 ? null : "plain"))}>
          <div className={header}>
            <Icon icon={packageIcon} aria-hidden className={cn("size-5", blue)} />
            Code object
          </div>
          <div className="py-3">
            <div className="px-3 text-xs leading-7 text-muted-foreground">Bytecode</div>
            <div className="relative font-mono text-xs leading-7 text-foreground/80">
              {bytecode.map((line, i) => (
                <div
                  key={line}
                  style={{ transitionDelay: step === 1 ? `${i * 200}ms` : undefined }}
                  className={cn(
                    "h-7 px-3 whitespace-pre",
                    fade,
                    step < 1 && "opacity-0",
                    i === current && "bg-emerald-500/15 text-foreground",
                  )}
                >
                  {line}
                </div>
              ))}
              {/* The VM's pointer to the current line: straight across in a row... */}
              <div
                aria-hidden
                style={{ transform: `translateY(${Math.max(current, 0) * 1.75}rem)` }}
                className={cn(
                  "absolute top-0 left-full hidden h-7 w-16 items-center transition duration-300 ease-out md:flex lg:w-20",
                  lineTone("green"),
                  !running && "opacity-0",
                )}
              >
                <Arrow to="left" className="ml-2" />
              </div>
              {/* ...and bent up from the VM below in a column (-bottom = card padding + gap). */}
              <div
                aria-hidden
                style={{ top: `${Math.max(current, 0) * 1.75 + 0.875}rem` }}
                className={cn(
                  "absolute right-8 -bottom-13 w-16 rounded-tr-lg border-t border-r border-current transition-[top,opacity] duration-300 ease-out md:hidden",
                  lineTone("green"),
                  !running && "opacity-0",
                )}
              >
                <Arrowhead className="top-[-0.5px] left-0 rotate-90" />
              </div>
            </div>
          </div>
        </div>

        <div className={cn(panel, "mt-10 md:col-start-5 md:mt-0", fade, panelTone(running ? "green" : null))}>
          <div className={header}>
            <Icon icon={cpu} aria-hidden className={cn("size-5 shrink-0", green)} />
            Python VM
          </div>
          <div className={cn("flex flex-col px-3 py-3 text-xs leading-7 text-muted-foreground", fade, !running && "opacity-0")}>
            <span>Running</span>
            <span className="h-7 font-mono text-foreground">{bytecode[current]?.split(" ")[0]}</span>
          </div>
        </div>
      </div>
      <DiagramCaption
        playing={playing}
        onToggle={toggle}
        sentences={[
          "Python first compiles your file into a code object, which holds the bytecode.",
          "Then the Python Virtual Machine executes the bytecode instruction by instruction.",
        ]}
      />
    </figure>
  );
}
