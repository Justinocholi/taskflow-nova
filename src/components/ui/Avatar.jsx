import React from "react";
import { cn } from "../../lib/cn";
import { initialsFromName } from "../../lib/format";

const palette = [
  "from-brand-500 to-violet-500",
  "from-emerald-500 to-teal-500",
  "from-pink-500 to-rose-500",
  "from-amber-500 to-orange-500",
  "from-sky-500 to-cyan-500",
  "from-violet-500 to-fuchsia-500",
  "from-lime-500 to-emerald-500",
];

const hashColor = (str = "") => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return palette[Math.abs(h) % palette.length];
};

const sizes = {
  xs: "h-5 w-5 text-[10px]",
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm",
  xl: "h-16 w-16 text-lg",
};

export function Avatar({ name = "?", size = "md", status, className, ring }) {
  const color = hashColor(name);
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-full text-white font-semibold bg-gradient-to-br shrink-0",
        color,
        sizes[size],
        ring && "ring-2 ring-white dark:ring-ink-900",
        className
      )}
      title={name}
    >
      {initialsFromName(name) || "?"}
      {status ? (
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-ink-900",
            status === "online" && "bg-emerald-500",
            status === "away" && "bg-amber-500",
            status === "offline" && "bg-ink-400"
          )}
        />
      ) : null}
    </div>
  );
}

export function AvatarGroup({ users = [], max = 4, size = "sm" }) {
  const visible = users.slice(0, max);
  const extra = users.length - visible.length;
  return (
    <div className="flex -space-x-2">
      {visible.map((u) => (
        <Avatar key={u.id || u.name} name={u.name} size={size} ring />
      ))}
      {extra > 0 ? (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 font-medium ring-2 ring-white dark:ring-ink-900",
            sizes[size]
          )}
        >
          +{extra}
        </div>
      ) : null}
    </div>
  );
}

export default Avatar;
