import React from "react";
import { useOutletContext } from "react-router-dom";
import { CalendarClock, Clock } from "lucide-react";
import { Card, CardBody, CardHeader, CardTitle } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { useTaskStore, PRIORITIES } from "../../store/useTaskStore";
import { formatDateLabel, daysUntil } from "../../lib/format";
import { cn } from "../../lib/cn";

export default function UpcomingTasks() {
  const tasks = useTaskStore((s) => s.tasks);
  const members = useTaskStore((s) => s.members);
  const ctx = useOutletContext();

  const upcoming = tasks
    .filter((t) => t.status !== "done" && t.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 6);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Upcoming deadlines</CardTitle>
      </CardHeader>
      <CardBody className="space-y-2">
        {upcoming.map((t) => {
          const days = daysUntil(t.dueDate);
          const priority = PRIORITIES.find((p) => p.id === t.priority);
          const assignee = members.find((m) => m.id === t.assigneeIds[0]);
          return (
            <button
              key={t.id}
              onClick={() => ctx?.openTask?.(t.id)}
              className="w-full text-left flex items-center gap-3 p-2.5 rounded-xl hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors"
            >
              <div
                className={cn(
                  "h-9 w-9 rounded-lg grid place-items-center shrink-0",
                  days < 0
                    ? "bg-rose-500/10 text-rose-500"
                    : days <= 1
                    ? "bg-amber-500/10 text-amber-500"
                    : "bg-brand-500/10 text-brand-500"
                )}
              >
                <CalendarClock className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{t.title}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-ink-500 inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatDateLabel(t.dueDate)}
                  </span>
                  {priority && (
                    <Badge tone={t.priority === "high" ? "danger" : t.priority === "medium" ? "warning" : "success"}>
                      {priority.label}
                    </Badge>
                  )}
                </div>
              </div>
              {assignee && <Avatar name={assignee.name} size="sm" />}
            </button>
          );
        })}
      </CardBody>
    </Card>
  );
}
