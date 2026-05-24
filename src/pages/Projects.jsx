import React from "react";
import { Link, useParams, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Star, FolderKanban, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "../components/ui/Card";
import { AvatarGroup } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import TaskListView from "../features/tasks/TaskListView";
import { useTaskStore } from "../store/useTaskStore";
import { formatDateLabel } from "../lib/format";
import { cn } from "../lib/cn";

export default function Projects() {
  const { projectId } = useParams();
  if (projectId) return <ProjectDetail projectId={projectId} />;
  return <ProjectsIndex />;
}

function ProjectsIndex() {
  const projects = useTaskStore((s) => s.projects);
  const members = useTaskStore((s) => s.members);
  const toggleStar = useTaskStore((s) => s.toggleProjectStar);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider">Projects</div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            All projects
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {projects.length} active projects in this workspace.
          </p>
        </div>
        <Button><Plus className="h-4 w-4" /> New project</Button>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((p) => {
          const team = p.members
            .map((id) => members.find((m) => m.id === id))
            .filter(Boolean);
          return (
            <Link
              key={p.id}
              to={`/app/projects/${p.id}`}
              className="group rounded-2xl border border-ink-200/70 dark:border-ink-800/70 p-5 bg-white dark:bg-ink-900 hover:border-brand-500/60 hover:shadow-card transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={cn("h-11 w-11 rounded-xl grid place-items-center text-white text-sm font-bold", p.color)}>
                    {p.key.slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900 dark:text-ink-100 group-hover:text-brand-500 transition-colors">
                      {p.name}
                    </div>
                    <div className="text-xs text-ink-500 mt-0.5">
                      {p.key} · Due {formatDateLabel(p.dueDate)}
                    </div>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleStar(p.id);
                  }}
                  className="text-ink-400 hover:text-amber-500"
                >
                  <Star className={cn("h-4 w-4", p.starred && "fill-amber-500 text-amber-500")} />
                </button>
              </div>
              <p className="mt-3 text-sm text-ink-500 line-clamp-2">{p.description}</p>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-ink-500">Progress</span>
                  <span className="font-semibold">{p.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500 transition-all"
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <AvatarGroup users={team} max={4} size="xs" />
                <span className="inline-flex items-center gap-1 text-xs text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  Open <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function ProjectDetail({ projectId }) {
  const projects = useTaskStore((s) => s.projects);
  const tasks = useTaskStore((s) => s.tasks);
  const members = useTaskStore((s) => s.members);
  const ctx = useOutletContext();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="p-8">
        <EmptyState
          icon={FolderKanban}
          title="Project not found"
          description="Maybe it was moved or you don't have access."
          action={<Link to="/app/projects"><Button>Back to projects</Button></Link>}
        />
      </div>
    );
  }

  const projectTasks = tasks.filter((t) => t.projectId === projectId);
  const counts = ["todo", "in_progress", "review", "done"].map((status) => ({
    status,
    count: projectTasks.filter((t) => t.status === status).length,
  }));
  const team = project.members
    .map((id) => members.find((m) => m.id === id))
    .filter(Boolean);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <Link
        to="/app/projects"
        className="text-xs text-ink-500 hover:text-ink-800 dark:hover:text-ink-200 inline-flex items-center gap-1"
      >
        ← Back to projects
      </Link>

      <Card className="p-6">
        <div className="flex flex-wrap items-start gap-4 justify-between">
          <div className="flex items-start gap-4">
            <div className={cn("h-14 w-14 rounded-2xl grid place-items-center text-white text-base font-bold", project.color)}>
              {project.key.slice(0, 2)}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
              <p className="text-sm text-ink-500 mt-1 max-w-xl">{project.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <Badge tone="brand">{project.key}</Badge>
                <Badge tone="default">Due {formatDateLabel(project.dueDate)}</Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <AvatarGroup users={team} max={5} size="sm" />
            <Button onClick={() => ctx?.openNewTask?.()}><Plus className="h-4 w-4" /> Task</Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {counts.map((c) => (
            <div
              key={c.status}
              className="rounded-xl border border-ink-200/70 dark:border-ink-800/70 p-3 bg-ink-50/50 dark:bg-ink-950/40"
            >
              <div className="text-[11px] uppercase tracking-wider text-ink-500 font-semibold">
                {c.status.replace("_", " ")}
              </div>
              <div className="text-2xl font-bold mt-1">{c.count}</div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-ink-500">Overall progress</span>
            <span className="font-semibold">{project.progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tasks in this project</CardTitle>
        </CardHeader>
        <CardBody className="pt-0">
          {projectTasks.length ? (
            <TaskListView
              tasks={projectTasks}
              onTaskClick={(id) => ctx?.openTask?.(id)}
            />
          ) : (
            <EmptyState
              icon={FolderKanban}
              title="No tasks yet"
              description="Create your first task in this project."
              action={<Button onClick={() => ctx?.openNewTask?.()}><Plus className="h-4 w-4" /> New task</Button>}
            />
          )}
        </CardBody>
      </Card>
    </div>
  );
}
