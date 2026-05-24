import React from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, KanbanSquare } from "lucide-react";
import Button from "../components/ui/Button";
import TaskFilters from "../features/tasks/TaskFilters";
import KanbanBoard from "../features/tasks/KanbanBoard";
import TaskListView from "../features/tasks/TaskListView";
import TaskGridView from "../features/tasks/TaskGridView";
import EmptyState from "../components/ui/EmptyState";
import { useUiStore } from "../store/useUiStore";
import { useTaskStore, selectTasksFiltered } from "../store/useTaskStore";

export default function Tasks() {
  const view = useUiStore((s) => s.taskView);
  const filters = useUiStore((s) => s.filters);
  const tasks = useTaskStore((s) => selectTasksFiltered(s, filters));
  const ctx = useOutletContext();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider">Workspace</div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">All tasks</h1>
          <p className="text-sm text-ink-500 mt-1">
            {tasks.length} tasks across all projects. Drag, filter, group your way.
          </p>
        </div>
        <Button onClick={() => ctx?.openNewTask?.()}>
          <Plus className="h-4 w-4" /> New task
        </Button>
      </motion.div>

      <TaskFilters />

      {tasks.length === 0 ? (
        <EmptyState
          icon={KanbanSquare}
          title="No matching tasks"
          description="Try clearing your filters or create a new task to get going."
          action={
            <Button onClick={() => ctx?.openNewTask?.()}>
              <Plus className="h-4 w-4" /> Create task
            </Button>
          }
        />
      ) : view === "kanban" ? (
        <KanbanBoard
          tasks={tasks}
          onTaskClick={(id) => ctx?.openTask?.(id)}
          onAddTask={() => ctx?.openNewTask?.()}
        />
      ) : view === "list" ? (
        <TaskListView tasks={tasks} onTaskClick={(id) => ctx?.openTask?.(id)} />
      ) : (
        <TaskGridView tasks={tasks} onTaskClick={(id) => ctx?.openTask?.(id)} />
      )}
    </div>
  );
}
