import React from "react";
import { cn } from "../../lib/cn";

export function Logo({ size = "md", showWordmark = true, className }) {
  const dim = size === "sm" ? "h-7 w-7" : size === "lg" ? "h-10 w-10" : "h-8 w-8";
  const text = size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg";
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div
        className={cn(
          "relative grid place-items-center rounded-xl bg-gradient-to-br from-brand-500 via-violet-500 to-pink-500 shadow-glow",
          dim
        )}
      >
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2 text-white" aria-hidden>
          <path
            d="M5 12.5l4 4L19 6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/20" />
      </div>
      {showWordmark ? (
        <span
          className={cn(
            "font-bold tracking-tight bg-gradient-to-r from-ink-900 to-ink-600 dark:from-white dark:to-ink-300 bg-clip-text text-transparent",
            text
          )}
        >
          TaskFlow
        </span>
      ) : null}
    </div>
  );
}

export default Logo;
