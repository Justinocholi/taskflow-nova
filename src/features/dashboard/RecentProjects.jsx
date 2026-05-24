import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Card, CardBody, CardHeader, CardTitle } from "../../components/ui/Card";
import { AvatarGroup } from "../../components/ui/Avatar";
import { useTaskStore } from "../../store/useTaskStore";
import { formatDateLabel } from "../../lib/format";
import { cn } from "../../lib/cn";

export default function RecentProjects() {
  const projects = useTaskStore((s) => s.projects);
  const members = useTaskStore((s) => s.members);
  const toggleStar = useTaskStore((s) => s.toggleProjectStar);

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Active projects</CardTitle>
        <Link
          to="/app/projects"
          className="text-xs text-brand-500 hover:underline inline-flex items-center gap-1"
        >
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </CardHeader>
      <CardBody className="grid sm:grid-cols-2 gap-3">
        {projects.slice(0, 4).map((p) => {
          const team = p.members
            .map((id) => members.find((m) => m.id === id))
            .filter(Boolean);
          return (
            <Link
              to={`/app/projects/${p.id}`}
              key={p.id}
              className="group block rounded-xl border border-ink-200/70 dark:border-ink-800/70 p-4 bg-white dark:bg-ink-900 hover:border-brand-500/60 hover:shadow-soft transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <span className={cn("h-8 w-8 rounded-lg grid place-items-center text-white text-xs font-bold", p.color)}>
                    {p.key.slice(0, 2)}
                  </span>
                  <div>
                    <div className="font-semibold text-ink-900 dark:text-ink-100 group-hover:text-brand-500 transition-colors">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-ink-500">Due {formatDateLabel(p.dueDate)}</div>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleStar(p.id);
                  }}
                  className="text-ink-400 hover:text-amber-500"
                  aria-label="Toggle favorite"
                >
                  <Star
                    className={cn("h-4 w-4", p.starred && "fill-amber-500 text-amber-500")}
                  />
                </button>
              </div>
              <p className="mt-3 text-xs text-ink-500 line-clamp-2">{p.description}</p>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-ink-500">Progress</span>
                  <span className="font-medium">{p.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <AvatarGroup users={team} max={4} size="xs" />
                <span className="text-[11px] text-ink-500">{p.members.length} members</span>
              </div>
            </Link>
          );
        })}
      </CardBody>
    </Card>
  );
}
