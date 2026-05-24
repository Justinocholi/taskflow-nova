import React from "react";
import { cn } from "../../lib/cn";

export function Card({ className, children, as: Comp = "div", ...props }) {
  return (
    <Comp
      className={cn(
        "rounded-2xl border border-ink-200/70 dark:border-ink-800/70 bg-white dark:bg-ink-900/70 shadow-soft",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn("p-5 pb-3", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }) {
  return (
    <h3
      className={cn(
        "text-sm font-semibold text-ink-700 dark:text-ink-200 tracking-tight",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardBody({ className, children, ...props }) {
  return (
    <div className={cn("px-5 pb-5", className)} {...props}>
      {children}
    </div>
  );
}

export default Card;
