import React from "react";
import { Search, X, KanbanSquare, List, LayoutGrid } from "lucide-react";
import { Select, Input } from "../../components/ui/Input";
import { useUiStore } from "../../store/useUiStore";
import { useTaskStore, PRIORITIES } from "../../store/useTaskStore";
import { cn } from "../../lib/cn";

const VIEWS = [
  { id: "kanban", label: "Board", icon: KanbanSquare },
  { id: "list", label: "List", icon: List },
  { id: "grid", label: "Grid", icon: LayoutGrid },
];

export default function TaskFilters() {
  const view = useUiStore((s) => s.taskView);
  const setView = useUiStore((s) => s.setTaskView);
  const filters = useUiStore((s) => s.filters);
  const setFilter = useUiStore((s) => s.setFilter);
  const reset = useUiStore((s) => s.resetFilters);
  const projects = useTaskStore((s) => s.projects);
  const labels = useTaskStore((s) => s.labels);
  const members = useTaskStore((s) => s.members);

  const hasActive =
    filters.search ||
    filters.projectId !== "all" ||
    filters.priority !== "all" ||
    filters.labelId !== "all" ||
    filters.assigneeId !== "all";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex-1 min-w-[220px] max-w-md">
        <Input
          icon={Search}
          placeholder="Search tasks…"
          value={filters.search}
          onChange={(e) => setFilter({ search: e.target.value })}
        />
      </div>

      <Select
        value={filters.projectId}
        onChange={(e) => setFilter({ projectId: e.target.value })}
      >
        <option value="all">All projects</option>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </Select>

      <Select
        value={filters.priority}
        onChange={(e) => setFilter({ priority: e.target.value })}
      >
        <option value="all">Any priority</option>
        {PRIORITIES.map((p) => (
          <option key={p.id} value={p.id}>{p.label}</option>
        ))}
      </Select>

      <Select
        value={filters.labelId}
        onChange={(e) => setFilter({ labelId: e.target.value })}
      >
        <option value="all">Any label</option>
        {labels.map((l) => (
          <option key={l.id} value={l.id}>{l.name}</option>
        ))}
      </Select>

      <Select
        value={filters.assigneeId}
        onChange={(e) => setFilter({ assigneeId: e.target.value })}
      >
        <option value="all">Anyone</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>{m.name}</option>
        ))}
      </Select>

      {hasActive && (
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl text-xs text-ink-500 hover:text-ink-800 dark:hover:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800"
        >
          <X className="h-3.5 w-3.5" /> Clear
        </button>
      )}

      <div className="ml-auto inline-flex rounded-xl border border-ink-200 dark:border-ink-800 p-0.5 bg-white dark:bg-ink-900">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            onClick={() => setView(v.id)}
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium",
              view === v.id
                ? "bg-brand-500 text-white"
                : "text-ink-500 hover:text-ink-800 dark:hover:text-ink-200"
            )}
          >
            <v.icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{v.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
