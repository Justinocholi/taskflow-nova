import React from "react";
import { CalendarClock, MessageSquare, Paperclip } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { AvatarGroup } from "../../components/ui/Avatar";
import { useTaskStore, TASK_STATUSES, PRIORITIES } from "../../store/useTaskStore";
import { formatDateLabel, daysUntil } from "../../lib/format";
import { cn } from "../../lib/cn";

export default function TaskListView({ tasks, onTaskClick }) {
  const projects = useTaskStore((s) => s.projects);
  const members = useTaskStore((s) => s.members);
  const labels = useTaskStore((s) => s.labels);

  return (
    <div className="rounded-2xl border border-ink-200/70 dark:border-ink-800/70 bg-white dark:bg-ink-900 overflow-hidden">
      <div className="hidden md:grid grid-cols-12 gap-3 px-4 py-2.5 text-[11px] uppercase tracking-wider text-ink-500 font-semibold border-b border-ink-200/70 dark:border-ink-800/70 bg-ink-50/60 dark:bg-ink-950/40">
        <div className="col-span-5">Task</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-1">Priority</div>
        <div className="col-span-2">Due</div>
        <div className="col-span-2 text-right">Assignees</div>
      </div>
      <ul className="divide-y divide-ink-200/70 dark:divide-ink-800/70">
        {tasks.map((t) => {
          const project = projects.find((p) => p.id === t.projectId);
          const status = TASK_STATUSES.find((s) => s.id === t.status);
          const priority = PRIORITIES.find((p) => p.id === t.priority);
          const assignees = members.filter((m) => t.assigneeIds.includes(m.id));
          const taskLabels = labels.filter((l) => t.labels.includes(l.id));
          const days = t.dueDate ? daysUntil(t.dueDate) : null;
          return (
            <li key={t.id}>
              <button
                onClick={() => onTaskClick(t.id)}
                className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 px-4 py-3 hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors"
              >
                <div className="md:col-span-5 min-w-0 flex items-start gap-2.5">
                  {project && (
                    <span
                      className={cn("h-2 w-2 rounded-full mt-1.5 shrink-0", project.color)}
                      title={project.name}
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
                      {t.title}
                    </div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-[11px] text-ink-500">{project?.name}</span>
                      {taskLabels.slice(0, 2).map((l) => (
                        <span
                          key={l.id}
                          className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300"
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full", l.color)} />
                          {l.name}
                        </span>
                      ))}
                      {t.comments.length > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] text-ink-500">
                          <MessageSquare className="h-3 w-3" /> {t.comments.length}
                        </span>
                      )}
                      {t.attachments > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] text-ink-500">
                          <Paperclip className="h-3 w-3" /> {t.attachments}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <Badge tone={t.status === "done" ? "success" : t.status === "in_progress" ? "warning" : t.status === "review" ? "violet" : "brand"} dot>
                    {status?.label}
                  </Badge>
                </div>
                <div className="md:col-span-1">
                  <Badge tone={t.priority === "high" ? "danger" : t.priority === "medium" ? "warning" : "success"}>
                    {priority?.label}
                  </Badge>
                </div>
                <div className="md:col-span-2">
                  {t.dueDate ? (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-xs",
                        days < 0
                          ? "text-rose-500"
                          : days <= 1
                          ? "text-amber-500"
                          : "text-ink-500"
                      )}
                    >
                      <CalendarClock className="h-3.5 w-3.5" />
                      {formatDateLabel(t.dueDate)}
                    </span>
                  ) : (
                    <span className="text-xs text-ink-400">—</span>
                  )}
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  <AvatarGroup users={assignees} max={3} size="xs" />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
