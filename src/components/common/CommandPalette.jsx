import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  LayoutDashboard,
  KanbanSquare,
  FolderKanban,
  Users,
  Settings,
  Bell,
  CalendarDays,
  Plus,
  Sun,
  Moon,
} from "lucide-react";
import { useUiStore } from "../../store/useUiStore";
import { useTaskStore } from "../../store/useTaskStore";
import { Kbd } from "../ui/Kbd";
import { cn } from "../../lib/cn";

export default function CommandPalette({ onNewTask }) {
  const open = useUiStore((s) => s.commandOpen);
  const close = useUiStore((s) => s.closeCommand);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const theme = useUiStore((s) => s.theme);
  const tasks = useTaskStore((s) => s.tasks);
  const projects = useTaskStore((s) => s.projects);
  const members = useTaskStore((s) => s.members);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) setQuery("");
    setActive(0);
  }, [open]);

  const items = useMemo(() => {
    const nav = [
      { id: "nav-dash", label: "Go to Dashboard", icon: LayoutDashboard, to: "/app", group: "Navigate" },
      { id: "nav-tasks", label: "Go to Tasks", icon: KanbanSquare, to: "/app/tasks", group: "Navigate" },
      { id: "nav-projects", label: "Go to Projects", icon: FolderKanban, to: "/app/projects", group: "Navigate" },
      { id: "nav-calendar", label: "Go to Calendar", icon: CalendarDays, to: "/app/calendar", group: "Navigate" },
      { id: "nav-team", label: "Go to Team", icon: Users, to: "/app/team", group: "Navigate" },
      { id: "nav-notif", label: "Go to Inbox", icon: Bell, to: "/app/notifications", group: "Navigate" },
      { id: "nav-settings", label: "Go to Settings", icon: Settings, to: "/app/settings", group: "Navigate" },
    ];
    const actions = [
      { id: "act-new", label: "Create new task", icon: Plus, action: () => onNewTask?.(), group: "Actions" },
      {
        id: "act-theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        icon: theme === "dark" ? Sun : Moon,
        action: toggleTheme,
        group: "Actions",
      },
    ];
    const taskItems = tasks.slice(0, 12).map((t) => ({
      id: t.id,
      label: t.title,
      icon: KanbanSquare,
      to: `/app/tasks?focus=${t.id}`,
      group: "Tasks",
      subtitle: projects.find((p) => p.id === t.projectId)?.name,
    }));
    const projectItems = projects.map((p) => ({
      id: p.id,
      label: p.name,
      icon: FolderKanban,
      to: `/app/projects/${p.id}`,
      group: "Projects",
    }));
    const memberItems = members.slice(0, 8).map((m) => ({
      id: m.id,
      label: m.name,
      icon: Users,
      to: `/app/team`,
      group: "People",
      subtitle: m.title,
    }));
    const all = [...nav, ...actions, ...taskItems, ...projectItems, ...memberItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.subtitle || "").toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [query, tasks, projects, members, theme, toggleTheme, onNewTask]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(items.length - 1, a + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = items[active];
        if (!item) return;
        if (item.action) item.action();
        if (item.to) navigate(item.to);
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, items, active, navigate, close]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[14vh] px-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-md"
            onClick={close}
          />
          <motion.div
            initial={{ y: -14, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -14, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 shadow-card overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-ink-200 dark:border-ink-800">
              <Search className="h-4 w-4 text-ink-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, search anything…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
              />
              <Kbd>esc</Kbd>
            </div>
            <div className="max-h-[55vh] overflow-y-auto py-1.5">
              {items.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-ink-500">
                  No matches for “{query}”
                </div>
              ) : (
                renderGrouped(items, active, (item, idx) => {
                  if (item.action) item.action();
                  if (item.to) navigate(item.to);
                  close();
                  setActive(idx);
                })
              )}
            </div>
            <div className="border-t border-ink-200/70 dark:border-ink-800/70 px-3 py-2 flex items-center gap-3 text-[11px] text-ink-500">
              <span className="inline-flex items-center gap-1">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
                to navigate
              </span>
              <span className="inline-flex items-center gap-1">
                <Kbd>↵</Kbd> select
              </span>
              <span className="ml-auto inline-flex items-center gap-1">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd> open
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

function renderGrouped(items, active, onSelect) {
  const groups = items.reduce((acc, item) => {
    (acc[item.group] = acc[item.group] || []).push(item);
    return acc;
  }, {});
  let runningIdx = 0;
  return Object.entries(groups).map(([group, list]) => (
    <div key={group}>
      <div className="px-3 pt-2 pb-1 text-[10.5px] uppercase tracking-wider text-ink-400 font-semibold">
        {group}
      </div>
      {list.map((item) => {
        const idx = runningIdx++;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onSelect(item, idx)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm text-left",
              idx === active
                ? "bg-brand-500/10 text-brand-600 dark:text-brand-300"
                : "hover:bg-ink-100 dark:hover:bg-ink-800/80 text-ink-700 dark:text-ink-200"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="flex-1 truncate">{item.label}</span>
            {item.subtitle ? (
              <span className="text-xs text-ink-500 truncate max-w-[40%]">
                {item.subtitle}
              </span>
            ) : null}
            <ArrowRight className="h-3.5 w-3.5 text-ink-400" />
          </button>
        );
      })}
    </div>
  ));
}
