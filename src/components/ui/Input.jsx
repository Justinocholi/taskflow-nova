import React from "react";
import { cn } from "../../lib/cn";

export const Input = React.forwardRef(function Input(
  { className, icon: Icon, ...props },
  ref
) {
  return (
    <div className="relative w-full">
      {Icon ? (
        <Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
      ) : null}
      <input
        ref={ref}
        className={cn(
          "w-full h-10 rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/70",
          "text-sm placeholder:text-ink-400 text-ink-900 dark:text-ink-100",
          "px-3 transition-colors ring-focus",
          "focus:border-brand-500",
          Icon && "pl-9",
          className
        )}
        {...props}
      />
    </div>
  );
});

export const Textarea = React.forwardRef(function Textarea(
  { className, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "w-full min-h-[88px] rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/70",
        "text-sm placeholder:text-ink-400 text-ink-900 dark:text-ink-100",
        "p-3 transition-colors ring-focus focus:border-brand-500",
        className
      )}
      {...props}
    />
  );
});

export const Select = React.forwardRef(function Select(
  { className, children, ...props },
  ref
) {
  return (
    <select
      ref={ref}
      className={cn(
        "h-10 rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/70",
        "text-sm text-ink-900 dark:text-ink-100 px-3 pr-8 ring-focus focus:border-brand-500",
        "appearance-none bg-no-repeat bg-right",
        className
      )}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2394a3b8'><path d='M5.5 7.5L10 12l4.5-4.5z'/></svg>\")",
        backgroundPosition: "right 0.5rem center",
        backgroundSize: "1rem",
      }}
      {...props}
    >
      {children}
    </select>
  );
});

export default Input;
