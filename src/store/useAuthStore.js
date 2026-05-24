import { create } from "zustand";
import { persist } from "zustand/middleware";

const DEMO_USER = {
  id: "u_jordan",
  name: "Jordan Avery",
  email: "jordan@taskflow.app",
  title: "Founder & PM",
  avatarColor: "from-brand-500 to-violet-500",
};

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      remember: true,
      isLoading: false,
      error: null,

      login: async ({ email, password, remember = true }) => {
        set({ isLoading: true, error: null });
        await new Promise((r) => setTimeout(r, 650));
        if (!email || !password) {
          set({ isLoading: false, error: "Please enter your email and password." });
          return false;
        }
        set({
          user: { ...DEMO_USER, email },
          remember,
          isLoading: false,
          error: null,
        });
        return true;
      },

      signup: async ({ name, email, password }) => {
        set({ isLoading: true, error: null });
        await new Promise((r) => setTimeout(r, 650));
        if (!name || !email || !password) {
          set({ isLoading: false, error: "All fields are required." });
          return false;
        }
        set({
          user: { ...DEMO_USER, name, email },
          isLoading: false,
          error: null,
        });
        return true;
      },

      requestPasswordReset: async () => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 500));
        set({ isLoading: false });
        return true;
      },

      updateProfile: (patch) =>
        set((state) => ({ user: state.user ? { ...state.user, ...patch } : state.user })),

      logout: () => set({ user: null }),
    }),
    {
      name: "taskflow.auth",
      partialize: (s) => ({ user: s.remember ? s.user : null, remember: s.remember }),
    }
  )
);
