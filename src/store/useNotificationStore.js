import { create } from "zustand";
import { persist } from "zustand/middleware";
import { seedNotifications } from "../data/seed";

export const useNotificationStore = create(
  persist(
    (set) => ({
      notifications: seedNotifications,

      markAllRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),

      markRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      remove: (id) =>
        set((s) => ({
          notifications: s.notifications.filter((n) => n.id !== id),
        })),
    }),
    { name: "taskflow.notifications", version: 2 }
  )
);

export const selectUnreadCount = (state) =>
  state.notifications.filter((n) => !n.read).length;
