import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  seedTasks,
  seedProjects,
  seedMembers,
  seedLabels,
  seedActivity,
} from "../data/seed";

const newId = (prefix = "id") =>
  `${prefix}_${Math.random().toString(36).slice(2, 9)}`;

export const TASK_STATUSES = [
  { id: "todo", label: "To Do", accent: "bg-brand-500" },
  { id: "in_progress", label: "In Progress", accent: "bg-amber-500" },
  { id: "review", label: "In Review", accent: "bg-violet-500" },
  { id: "done", label: "Done", accent: "bg-emerald-500" },
];

export const PRIORITIES = [
  { id: "low", label: "Low", className: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-300" },
  { id: "medium", label: "Medium", className: "text-amber-600 bg-amber-500/10 dark:text-amber-300" },
  { id: "high", label: "High", className: "text-rose-600 bg-rose-500/10 dark:text-rose-300" },
];

export const useTaskStore = create(
  persist(
    (set, get) => ({
      tasks: seedTasks,
      projects: seedProjects,
      members: seedMembers,
      labels: seedLabels,
      activity: seedActivity,

      createTask: (data) => {
        const task = {
          id: newId("t"),
          title: data.title || "Untitled task",
          description: data.description || "",
          status: data.status || "todo",
          priority: data.priority || "medium",
          projectId: data.projectId || get().projects[0]?.id,
          assigneeIds: data.assigneeIds || [],
          labels: data.labels || [],
          dueDate: data.dueDate || null,
          createdAt: new Date().toISOString(),
          attachments: 0,
          comments: [],
          checklist: [],
        };
        set((s) => ({
          tasks: [task, ...s.tasks],
          activity: [
            {
              id: newId("a"),
              actorId: "u_jordan",
              action: "created",
              target: task.title,
              at: new Date().toISOString(),
            },
            ...s.activity,
          ],
        }));
        return task;
      },

      updateTask: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),

      moveTask: (id, status) =>
        set((s) => {
          const task = s.tasks.find((t) => t.id === id);
          if (!task || task.status === status) return s;
          return {
            tasks: s.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
            activity: [
              {
                id: newId("a"),
                actorId: "u_jordan",
                action: "moved",
                target: task.title,
                to: status,
                at: new Date().toISOString(),
              },
              ...s.activity,
            ],
          };
        }),

      deleteTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      toggleChecklist: (taskId, itemId) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  checklist: t.checklist.map((c) =>
                    c.id === itemId ? { ...c, done: !c.done } : c
                  ),
                }
              : t
          ),
        })),

      addChecklistItem: (taskId, text) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  checklist: [
                    ...t.checklist,
                    { id: newId("k"), text, done: false },
                  ],
                }
              : t
          ),
        })),

      addComment: (taskId, body) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  comments: [
                    ...t.comments,
                    {
                      id: newId("c"),
                      authorId: "u_jordan",
                      body,
                      at: new Date().toISOString(),
                    },
                  ],
                }
              : t
          ),
        })),

      toggleProjectStar: (id) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, starred: !p.starred } : p
          ),
        })),
    }),
    {
      name: "taskflow.tasks",
      version: 2,
    }
  )
);

export const selectTasksFiltered = (state, filters) => {
  const q = (filters.search || "").trim().toLowerCase();
  return state.tasks.filter((t) => {
    if (filters.projectId !== "all" && t.projectId !== filters.projectId)
      return false;
    if (filters.priority !== "all" && t.priority !== filters.priority)
      return false;
    if (filters.labelId !== "all" && !t.labels.includes(filters.labelId))
      return false;
    if (
      filters.assigneeId !== "all" &&
      !t.assigneeIds.includes(filters.assigneeId)
    )
      return false;
    if (q) {
      const hay = `${t.title} ${t.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
};
