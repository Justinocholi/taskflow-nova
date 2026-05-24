import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Paperclip, CheckSquare, CalendarClock } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { AvatarGroup } from "../../components/ui/Avatar";
import { useTaskStore, PRIORITIES } from "../../store/useTaskStore";
import { formatDateLabel, daysUntil } from "../../lib/format";
import { cn } from "../../lib/cn";

export default function TaskCard({ task, onClick, dragging, listeners, attributes, setActivatorRef }) {
  const projects = useTaskStore((s) => s.projects);
  const labels = useTaskStore((s) => s.labels);
  const members = useTaskStore((s) => s.members);

  const project = projects.find((p) => p.id === task.projectId);
  const taskLabels = labels.filter((l) => task.labels.includes(l.id));
  const assignees = members.filter((m) => task.assigneeIds.includes(m.id));
  const priority = PRIORITIES.find((p) => p.id === task.priority);
  const checklistDone = task.checklist.filter((c) => c.done).length;
  const days = task.dueDate != null ? daysUntil(task.dueDate) : null;

  return (
    <motion.div
      layout
      onClick={(e) => {
        // Don't open modal when interacting with drag handle
        if (e.target.closest("[data-drag-handle]")) return;
        onClick?.();
      }}
      className={cn(
        "group rounded-xl border border-ink-200/70 dark:border-ink-800/70 bg-white dark:bg-ink-900 p-3.5 cursor-pointer transition-all",
        "hover:border-brand-500/60 hover:shadow-soft",
        dragging && "opacity-50 ring-2 ring-brand-500/40"
      )}
    >
      <div className="flex items-start gap-2">
        {project && (
          <span
            className={cn("h-2 w-2 rounded-full mt-2 shrink-0", project.color)}
            title={project.name}
          />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100 line-clamp-2 flex-1">
              {task.title}
            </h4>
            <button
              data-drag-handle
              ref={setActivatorRef}
              {...listeners}
              {...attributes}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-ink-400 hover:text-ink-700 dark:hover:text-ink-200 cursor-grab active:cursor-grabbing select-none"
              aria-label="Drag"
              onClick={(e) => e.stopPropagation()}
            >
              <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                <circle cx="7" cy="5" r="1.4" />
                <circle cx="7" cy="10" r="1.4" />
                <circle cx="7" cy="15" r="1.4" />
                <circle cx="13" cy="5" r="1.4" />
                <circle cx="13" cy="10" r="1.4" />
                <circle cx="13" cy="15" r="1.4" />
              </svg>
            </button>
          </div>

          {taskLabels.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {taskLabels.map((l) => (
                <span
                  key={l.id}
                  className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300"
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", l.color)} />
                  {l.name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              {priority && (
                <Badge
                  tone={task.priority === "high" ? "danger" : task.priority === "medium" ? "warning" : "success"}
                  dot
                >
                  {priority.label}
                </Badge>
              )}
              {task.dueDate ? (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-[11px]",
                    days < 0
                      ? "text-rose-500"
                      : days <= 1
                      ? "text-amber-500"
                      : "text-ink-500"
                  )}
                >
                  <CalendarClock className="h-3 w-3" />
                  {formatDateLabel(task.dueDate)}
                </span>
              ) : null}
            </div>
            <AvatarGroup users={assignees} max={3} size="xs" />
          </div>

          {(task.comments.length > 0 || task.attachments > 0 || task.checklist.length > 0) && (
            <div className="mt-2.5 flex items-center gap-3 text-[11px] text-ink-500 border-t border-ink-100 dark:border-ink-800/70 pt-2">
              {task.comments.length > 0 && (
                <span className="inline-flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" /> {task.comments.length}
                </span>
              )}
              {task.attachments > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Paperclip className="h-3 w-3" /> {task.attachments}
                </span>
              )}
              {task.checklist.length > 0 && (
                <span className="inline-flex items-center gap-1">
                  <CheckSquare className="h-3 w-3" /> {checklistDone}/{task.checklist.length}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
