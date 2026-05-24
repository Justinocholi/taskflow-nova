import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Menu,
  Bell,
  Plus,
  Command as CommandIcon,
  LogOut,
  UserCog,
  Settings,
  HelpCircle,
} from "lucide-react";
import { Logo } from "../common/Logo";
import { ThemeToggle } from "../common/ThemeToggle";
import { useUiStore } from "../../store/useUiStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useNotificationStore, selectUnreadCount } from "../../store/useNotificationStore";
import { Avatar } from "../ui/Avatar";
import { Kbd } from "../ui/Kbd";
import { cn } from "../../lib/cn";

export default function Topbar({ onNewTask }) {
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const openCommand = useUiStore((s) => s.openCommand);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const notifications = useNotificationStore((s) => s.notifications);
  const unread = useNotificationStore(selectUnreadCount);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
      if (!notifRef.current?.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-14 backdrop-blur-xl bg-white/80 dark:bg-ink-950/80 border-b border-ink-200/70 dark:border-ink-800/70">
      <div className="h-full flex items-center gap-3 px-3 sm:px-4">
        <button
          onClick={() => setMobileNavOpen(true)}
          className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="lg:hidden">
          <Logo showWordmark={false} />
        </div>

        <button
          onClick={openCommand}
          className="hidden md:flex flex-1 max-w-md items-center gap-2 px-3 h-9 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/60 dark:bg-ink-900/60 hover:bg-ink-100 dark:hover:bg-ink-800/80 text-sm text-ink-500"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search tasks, projects, people…</span>
          <span className="hidden md:inline-flex items-center gap-1">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>

        <button
          onClick={openCommand}
          className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 ml-auto"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>

        <div className="hidden md:flex ml-auto items-center gap-1">
          <button
            onClick={onNewTask}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 shadow-sm shadow-brand-500/20 transition-colors"
          >
            <Plus className="h-4 w-4" /> New task
          </button>
          <button
            onClick={openCommand}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
            aria-label="Command palette"
          >
            <CommandIcon className="h-4 w-4" />
          </button>
          <ThemeToggle />
        </div>

        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative h-9 w-9 inline-flex items-center justify-center rounded-lg text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unread ? (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-ink-950" />
            ) : null}
          </button>
          <AnimatePresence>
            {notifOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute right-0 mt-2 w-80 max-w-[92vw] rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-ink-200/70 dark:border-ink-800/70">
                  <div className="font-semibold text-sm">Notifications</div>
                  <button
                    onClick={() => {
                      setNotifOpen(false);
                      navigate("/app/notifications");
                    }}
                    className="text-xs text-brand-500 hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="max-h-96 overflow-y-auto divide-y divide-ink-200/70 dark:divide-ink-800/70">
                  {notifications.slice(0, 5).map((n) => (
                    <button
                      key={n.id}
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(n.href || "/app/notifications");
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-ink-50 dark:hover:bg-ink-800/60 flex gap-3"
                    >
                      <span
                        className={cn(
                          "mt-1 h-2 w-2 rounded-full shrink-0",
                          !n.read ? "bg-brand-500" : "bg-transparent"
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
                          {n.title}
                        </div>
                        <div className="text-xs text-ink-500 line-clamp-2">
                          {n.body}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div ref={menuRef} className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full ring-focus"
            aria-label="Account menu"
          >
            <Avatar name={user?.name || "You"} size="sm" status="online" />
          </button>
          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute right-0 mt-2 w-64 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card overflow-hidden"
              >
                <div className="p-3 border-b border-ink-200/70 dark:border-ink-800/70 flex gap-3">
                  <Avatar name={user?.name || "You"} />
                  <div className="min-w-0">
                    <div className="font-medium text-sm truncate">
                      {user?.name}
                    </div>
                    <div className="text-xs text-ink-500 truncate">
                      {user?.email}
                    </div>
                  </div>
                </div>
                <div className="p-1.5 text-sm">
                  {[
                    { icon: UserCog, label: "Profile", to: "/app/settings/profile" },
                    { icon: Settings, label: "Settings", to: "/app/settings" },
                    { icon: HelpCircle, label: "Help & shortcuts", to: "/app/settings" },
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setMenuOpen(false);
                        navigate(item.to);
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 text-left"
                    >
                      <item.icon className="h-4 w-4 text-ink-500" />
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="p-1.5 border-t border-ink-200/70 dark:border-ink-800/70">
                  <button
                    onClick={() => {
                      logout();
                      navigate("/login");
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-rose-500/10 text-rose-600 dark:text-rose-300 text-sm"
                  >
                    <LogOut className="h-4 w-4" /> Sign out
                  </button>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
