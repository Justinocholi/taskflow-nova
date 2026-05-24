import React from "react";
import { cn } from "../../lib/cn";

const variants = {
  primary:
    "bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 shadow-sm shadow-brand-500/20",
  secondary:
    "bg-ink-900/5 dark:bg-white/5 text-ink-900 dark:text-ink-100 hover:bg-ink-900/10 dark:hover:bg-white/10 border border-ink-200/70 dark:border-ink-800/70",
  ghost:
    "text-ink-700 dark:text-ink-200 hover:bg-ink-900/5 dark:hover:bg-white/5",
  outline:
    "border border-ink-200 dark:border-ink-800 text-ink-900 dark:text-ink-100 hover:bg-ink-50 dark:hover:bg-ink-900/60",
  danger:
    "bg-rose-500 text-white hover:bg-rose-600 active:bg-rose-700 shadow-sm shadow-rose-500/20",
  gradient:
    "text-white bg-gradient-to-r from-brand-500 via-violet-500 to-pink-500 hover:shadow-glow",
};

const sizes = {
  sm: "h-8 px-3 text-sm rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-xl gap-2",
  lg: "h-12 px-5 text-base rounded-xl gap-2",
  icon: "h-9 w-9 rounded-lg",
};

const Button = React.forwardRef(function Button(
  {
    as: Comp = "button",
    variant = "primary",
    size = "md",
    className,
    loading,
    children,
    disabled,
    ...props
  },
  ref
) {
  return (
    <Comp
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-150 ring-focus",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="inline-block h-4 w-4 rounded-full border-2 border-current border-r-transparent animate-spin" />
      ) : null}
      {children}
    </Comp>
  );
});

export default Button;
