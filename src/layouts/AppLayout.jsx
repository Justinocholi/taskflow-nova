import React, { useEffect, useState } from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import CommandPalette from "../components/common/CommandPalette";
import TaskModal from "../features/tasks/TaskModal";
import { useAuthStore } from "../store/useAuthStore";
import { useUiStore } from "../store/useUiStore";
import { useShortcuts } from "../hooks/useShortcuts";

export default function AppLayout() {
  const user = useAuthStore((s) => s.user);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const initTheme = useUiStore((s) => s.initTheme);
  const location = useLocation();
  const [taskModal, setTaskModal] = useState({ open: false, taskId: null });

  useEffect(() => initTheme(), [initTheme]);
  useEffect(() => setMobileNavOpen(false), [location.pathname, setMobileNavOpen]);

  const openNewTask = () => setTaskModal({ open: true, taskId: null });
  const openTask = (taskId) => setTaskModal({ open: true, taskId });
  const closeTaskModal = () => setTaskModal({ open: false, taskId: null });

  useShortcuts({ onNewTask: openNewTask });

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  return (
    <div className="min-h-screen flex bg-ink-50 dark:bg-ink-950">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onNewTask={openNewTask} />
        <main className="flex-1 min-w-0">
          <Outlet context={{ openNewTask, openTask }} />
        </main>
      </div>
      <CommandPalette onNewTask={openNewTask} />
      <TaskModal
        open={taskModal.open}
        taskId={taskModal.taskId}
        onClose={closeTaskModal}
      />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className:
            "!bg-white dark:!bg-ink-900 !text-ink-900 dark:!text-ink-100 !border !border-ink-200 dark:!border-ink-800 !shadow-card !rounded-xl",
        }}
      />
    </div>
  );
}
