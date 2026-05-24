import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { useUiStore } from "../../store/useUiStore";
import { seedWorkspaces } from "../../data/seed";
import { cn } from "../../lib/cn";

export default function WorkspaceSwitcher() {
  const current = useUiStore((s) => s.currentWorkspaceId);
  const setWorkspace = useUiStore((s) => s.setWorkspace);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const workspace = seedWorkspaces.find((w) => w.id === current) || seedWorkspaces[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 bg-ink-50 dark:bg-ink-900/60 border border-ink-200/70 dark:border-ink-800/70 hover:bg-ink-100 dark:hover:bg-ink-800/80 transition-colors"
      >
        <span
          className={cn(
            "h-7 w-7 rounded-lg bg-gradient-to-br grid place-items-center text-white text-xs font-bold",
            workspace.color
          )}
        >
          {workspace.name[0]}
        </span>
        <div className="text-left flex-1 min-w-0">
          <div className="text-sm font-semibold truncate text-ink-900 dark:text-ink-100">
            {workspace.name}
          </div>
          <div className="text-[11px] text-ink-500">{workspace.plan} plan</div>
        </div>
        <ChevronsUpDown className="h-3.5 w-3.5 text-ink-400" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute z-30 mt-2 w-full rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card p-1.5"
          >
            <div className="text-[10.5px] uppercase tracking-wider text-ink-400 font-semibold px-2 pt-1 pb-1.5">
              Workspaces
            </div>
            {seedWorkspaces.map((w) => (
              <button
                key={w.id}
                onClick={() => {
                  setWorkspace(w.id);
                  setOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800"
              >
                <span
                  className={cn(
                    "h-6 w-6 rounded-md bg-gradient-to-br grid place-items-center text-white text-[11px] font-bold",
                    w.color
                  )}
                >
                  {w.name[0]}
                </span>
                <div className="text-left flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
                    {w.name}
                  </div>
                  <div className="text-[10px] text-ink-500">{w.plan}</div>
                </div>
                {w.id === current ? (
                  <Check className="h-4 w-4 text-brand-500" />
                ) : null}
              </button>
            ))}
            <div className="mt-1 pt-1.5 border-t border-ink-200/70 dark:border-ink-800/70">
              <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800">
                <Plus className="h-4 w-4" /> Create workspace
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
