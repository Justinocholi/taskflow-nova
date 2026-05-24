import { create } from "zustand";
import { persist } from "zustand/middleware";

const applyTheme = (theme) => {
  if (typeof document === "undefined") return;
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.style.setProperty(
    "color-scheme",
    isDark ? "dark" : "light"
  );
};

export const useUiStore = create(
  persist(
    (set, get) => ({
      theme: "dark",
      sidebarCollapsed: false,
      mobileNavOpen: false,
      commandOpen: false,
      currentWorkspaceId: "ws_acme",
      taskView: "kanban", // kanban | list | grid
      filters: {
        search: "",
        projectId: "all",
        priority: "all",
        labelId: "all",
        assigneeId: "all",
      },

      initTheme: () => {
        applyTheme(get().theme);
      },
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
      toggleTheme: () => {
        const next = get().theme === "dark" ? "light" : "dark";
        applyTheme(next);
        set({ theme: next });
      },

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),

      openCommand: () => set({ commandOpen: true }),
      closeCommand: () => set({ commandOpen: false }),
      toggleCommand: () => set((s) => ({ commandOpen: !s.commandOpen })),

      setWorkspace: (id) => set({ currentWorkspaceId: id }),

      setTaskView: (view) => set({ taskView: view }),
      setFilter: (patch) =>
        set((s) => ({ filters: { ...s.filters, ...patch } })),
      resetFilters: () =>
        set({
          filters: {
            search: "",
            projectId: "all",
            priority: "all",
            labelId: "all",
            assigneeId: "all",
          },
        }),
    }),
    {
      name: "taskflow.ui",
      partialize: (s) => ({
        theme: s.theme,
        sidebarCollapsed: s.sidebarCollapsed,
        currentWorkspaceId: s.currentWorkspaceId,
        taskView: s.taskView,
      }),
    }
  )
);
