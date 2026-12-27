"use client"

import { useId } from "react"
import { motion, useReducedMotion } from "motion/react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

/** Single choice whose highlight springs between options. Picking the selected option again also calls onSelect. */
function SegmentedControl<T extends string>({
  options,
  value,
  onSelect,
  label,
  className,
}: {
  options: { value: T; label: string }[]
  value: T
  onSelect: (value: T) => void
  label: string
  className?: string
}) {
  const id = useId()
  const reducedMotion = useReducedMotion()

  return (
    <ToggleGroup
      type="single"
      size="sm"
      spacing={1}
      aria-label={label}
      value={value}
      // Radix sends "" when the selected item is picked again.
      onValueChange={(next) => onSelect((next || value) as T)}
      className={cn("isolate rounded-lg border border-border bg-foreground/[0.05] p-1", className)}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          // z-auto: a stacking context here would paint the moving highlight over the other label.
          className="relative cursor-pointer px-4 text-muted-foreground transition-colors duration-300 hover:bg-transparent hover:text-foreground focus:z-auto focus-visible:z-auto data-[state=on]:bg-transparent data-[state=on]:text-foreground"
        >
          {option.value === value && (
            <motion.span
              aria-hidden
              layoutId={id}
              layoutDependency={value}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", duration: 0.55, bounce: 0.3 }}
              style={{ borderRadius: 10 }}
              className="absolute inset-0 -z-10 bg-background-light shadow-sm dark:bg-foreground/15"
            />
          )}
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { SegmentedControl }
