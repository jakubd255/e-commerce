"use client";

import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils/cn";

export interface CounterButtonProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  className?: string;
}

const stepClass =
  "flex h-full w-9 items-center justify-center transition-colors " +
  "hover:bg-accent hover:text-accent-foreground dark:hover:bg-input/50 " +
  "outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] " +
  "disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

export function CounterButton({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled,
  className,
}: CounterButtonProps) {
  const prev = useRef(value);
  const direction = value >= prev.current ? 1 : -1;
  prev.current = value;

  const canDecrement = !disabled && value > min;
  const canIncrement = !disabled && value < max;

  return (
    <div
      aria-disabled={disabled}
      className={cn(
        "inline-flex h-9 items-center rounded-md border bg-background shadow-xs",
        "dark:bg-input/30 dark:border-input",
        disabled && "opacity-50",
        className
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value-1)}
        disabled={!canDecrement}
        className={cn(stepClass, "rounded-l-md")}
      >
        <Minus className="size-3.5"/>
      </button>
      <div
        aria-live="polite"
        className="flex h-full w-10 items-center justify-center overflow-hidden border-x text-sm font-medium dark:border-input"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{y: direction * 20, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: direction * -20, opacity: 0}}
            transition={{duration: 0.15, ease: "easeOut"}}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        disabled={!canIncrement}
        className={cn(stepClass, "rounded-r-md")}
      >
        <Plus className="size-3.5"/>
      </button>
    </div>
  );
}

export default CounterButton;