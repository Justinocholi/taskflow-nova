import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  AtSign,
  CalendarClock,
  UserPlus,
  MessageSquare,
  Building,
  CheckCheck,
  Trash2,
} from "lucide-react";
import { Card } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import { useNotificationStore } from "../store/useNotificationStore";
import { useTaskStore } from "../store/useTaskStore";
import { formatRelative } from "../lib/format";
import { cn } from "../lib/cn";

const TABS = [
  { id: "all", label: "All", icon: Bell },
  { id: "mention", label: "Mentions", icon: AtSign },
  { id: "due", label: "Due", icon: CalendarClock },
  { id: "assigned", label: "Assigned", icon: UserPlus },
  { id: "comment", label: "Comments", icon: MessageSquare },
  { id: "workspace", label: "Workspace", icon: Building },
];

const ICONS = {
  mention: AtSign,
  due: CalendarClock,
  assigned: UserPlus,
  comment: MessageSquare,
  workspace: Building,
};

export default function Notifications() {
  const notifications = useNotificationStore((s) => s.notifications);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const markRead = useNotificationStore((s) => s.markRead);
  const remove = useNotificationStore((s) => s.remove);
  const members = useTaskStore((s) => s.members);
  const [tab, setTab] = useState("all");
  const navigate = useNavigate();

  const filtered = tab === "all" ? notifications : notifications.filter((n) => n.category === tab);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider inline-flex items-center gap-1">
            <Bell className="h-3.5 w-3.5" /> Inbox
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Your notifications
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Everything that needs your attention, in one place.
          </p>
        </div>
        <Button variant="outline" onClick={markAllRead}>
          <CheckCheck className="h-4 w-4" /> Mark all read
        </Button>
      </motion.div>

      <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1">
        {TABS.map((t) => {
          const count = t.id === "all"
            ? notifications.filter((n) => !n.read).length
            : notifications.filter((n) => n.category === t.id && !n.read).length;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "shrink-0 inline-flex items-center gap-2 px-3 h-9 rounded-xl text-sm font-medium border transition-colors",
                tab === t.id
                  ? "bg-brand-500 text-white border-brand-500"
                  : "border-ink-200 dark:border-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
              )}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              {count > 0 && (
                <span
                  className={cn(
                    "ml-1 inline-flex items-center justify-center min-w-[18px] h-4 px-1 rounded-full text-[10px] font-semibold",
                    tab === t.id ? "bg-white/20 text-white" : "bg-brand-500/15 text-brand-600 dark:text-brand-300"
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Card>
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyState
                icon={Bell}
                title="You're all caught up"
                description="No notifications in this category right now."
                className="border-0"
              />
            </motion.div>
          ) : (
            <ul className="divide-y divide-ink-200/70 dark:divide-ink-800/70">
              {filtered.map((n) => {
                const Icon = ICONS[n.category] || Bell;
                const actor = members.find((m) => m.id === n.actorId);
                return (
                  <motion.li
                    key={n.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    className={cn(
                      "group flex items-start gap-3 px-4 sm:px-5 py-4 hover:bg-ink-50 dark:hover:bg-ink-800/40 transition-colors cursor-pointer",
                      !n.read && "bg-brand-500/5"
                    )}
                    onClick={() => {
                      markRead(n.id);
                      if (n.href) navigate(n.href);
                    }}
                  >
                    {actor ? (
                      <Avatar name={actor.name} />
                    ) : (
                      <div className="h-9 w-9 rounded-xl bg-brand-500/10 text-brand-500 grid place-items-center shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-ink-900 dark:text-ink-100 truncate">
                          {n.title}
                        </span>
                        <Badge tone="default">{n.category}</Badge>
                        {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
                      </div>
                      <p className="text-sm text-ink-500 mt-0.5 line-clamp-2">{n.body}</p>
                      <div className="text-xs text-ink-400 mt-1">{formatRelative(n.at)}</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        remove(n.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md text-ink-400 hover:text-rose-500"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
