import React from "react";
import { Card, CardBody, CardHeader, CardTitle } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { useTaskStore } from "../../store/useTaskStore";
import { formatRelative } from "../../lib/format";

export default function ActivityFeed({ limit = 8 }) {
  const activity = useTaskStore((s) => s.activity);
  const members = useTaskStore((s) => s.members);

  const memberById = (id) => members.find((m) => m.id === id);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
      </CardHeader>
      <CardBody className="flex-1 overflow-y-auto max-h-[420px] pr-2">
        <ol className="relative pl-5">
          <span className="absolute left-2 top-1.5 bottom-1.5 w-px bg-ink-200 dark:bg-ink-800" />
          {activity.slice(0, limit).map((a) => {
            const actor = memberById(a.actorId);
            return (
              <li key={a.id} className="relative pb-4 last:pb-0">
                <span className="absolute -left-3 top-1 h-3 w-3 rounded-full bg-white dark:bg-ink-900 ring-4 ring-brand-500/30">
                  <span className="absolute inset-0 rounded-full bg-brand-500" />
                </span>
                <div className="flex items-start gap-3">
                  <Avatar name={actor?.name || "?"} size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm text-ink-800 dark:text-ink-200">
                      <span className="font-semibold">{actor?.name || "Someone"}</span>{" "}
                      <span className="text-ink-500">{a.action}</span>{" "}
                      <span className="font-medium text-ink-900 dark:text-ink-100">
                        {a.target}
                      </span>
                      {a.to ? (
                        <>
                          {" "}
                          <span className="text-ink-500">→</span>{" "}
                          <span className="font-medium capitalize">{a.to.replace("_", " ")}</span>
                        </>
                      ) : null}
                    </div>
                    <div className="text-xs text-ink-500 mt-0.5">
                      {formatRelative(a.at)}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </CardBody>
    </Card>
  );
}
