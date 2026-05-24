import React from "react";
import { cn } from "../../lib/cn";

export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl border border-dashed border-ink-200 dark:border-ink-800",
        className
      )}
    >
      {Icon ? (
        <div className="h-12 w-12 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6" />
        </div>
      ) : null}
      <h3 className="text-base font-semibold text-ink-900 dark:text-ink-100">
        {title}
      </h3>
      {description ? (
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1 max-w-sm">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export default EmptyState;
