import React from "react";
import { cn } from "../../lib/cn";

export function Kbd({ children, className }) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md text-[10.5px] font-medium",
        "bg-ink-100 text-ink-600 border border-ink-200",
        "dark:bg-ink-800/80 dark:text-ink-300 dark:border-ink-700",
        className
      )}
    >
      {children}
    </kbd>
  );
}

export default Kbd;
