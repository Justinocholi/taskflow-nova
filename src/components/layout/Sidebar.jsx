import React from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  KanbanSquare,
  FolderKanban,
  CalendarDays,
  Users,
  Bell,
  Settings,
  Star,
  ChevronsLeft,
  ChevronsRight,
  Plus,
} from "lucide-react";
import { Logo } from "../common/Logo";
import { useUiStore } from "../../store/useUiStore";
import { useTaskStore } from "../../store/useTaskStore";
import { useNotificationStore, selectUnreadCount } from "../../store/useNotificationStore";
import { useAuthStore } from "../../store/useAuthStore";
import { cn } from "../../lib/cn";
import { Avatar } from "../ui/Avatar";
import WorkspaceSwitcher from "../common/WorkspaceSwitcher";

const NAV = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/tasks", label: "Tasks", icon: KanbanSquare },
  { to: "/app/projects", label: "Projects", icon: FolderKanban },
  { to: "/app/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/app/team", label: "Team", icon: Users },
  { to: "/app/notifications", label: "Inbox", icon: Bell },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

function NavItem({ to, label, icon: Icon, end, badge, collapsed }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-brand-500/10 text-brand-600 dark:text-brand-300"
            : "text-ink-600 dark:text-ink-300 hover:bg-ink-100/70 dark:hover:bg-ink-800/70 hover:text-ink-900 dark:hover:text-white"
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive ? (
            <motion.span
              layoutId="sidebar-active"
              className="absolute inset-y-1 left-0 w-1 rounded-r-full bg-brand-500"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          ) : null}
          <Icon className="h-4 w-4 shrink-0" />
          {!collapsed && (
            <span className="flex-1 truncate">{label}</span>
          )}
          {!collapsed && badge ? (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-brand-500 text-white text-[10px] font-semibold">
              {badge}
            </span>
          ) : null}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggle = useUiStore((s) => s.toggleSidebar);
  const mobileOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const projects = useTaskStore((s) => s.projects);
  const unread = useNotificationStore(selectUnreadCount);
  const user = useAuthStore((s) => s.user);

  const content = (mobile = false) => (
    <div
      className={cn(
        "h-full flex flex-col bg-white dark:bg-ink-950/80 backdrop-blur-xl border-r border-ink-200/70 dark:border-ink-800/70",
        mobile ? "w-72" : collapsed ? "w-[76px]" : "w-64"
      )}
    >
      <div
        className={cn(
          "flex items-center px-3 h-14 border-b border-ink-200/70 dark:border-ink-800/70",
          collapsed && !mobile ? "justify-center" : "justify-between"
        )}
      >
        <Logo showWordmark={!collapsed || mobile} />
        {!mobile && (
          <button
            onClick={toggle}
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800"
            aria-label="Collapse sidebar"
          >
            {collapsed ? (
              <ChevronsRight className="h-4 w-4" />
            ) : (
              <ChevronsLeft className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {(!collapsed || mobile) && (
        <div className="px-3 pt-3">
          <WorkspaceSwitcher />
        </div>
      )}

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {NAV.map((item) => (
          <NavItem
            key={item.to}
            {...item}
            collapsed={collapsed && !mobile}
            badge={item.to === "/app/notifications" && unread ? unread : null}
          />
        ))}

        {(!collapsed || mobile) && (
          <div className="pt-5">
            <div className="px-3 pb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                Projects
              </span>
              <button
                className="h-5 w-5 rounded-md text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 inline-flex items-center justify-center"
                aria-label="New project"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-0.5">
              {projects.slice(0, 6).map((p) => (
                <NavLink
                  key={p.id}
                  to={`/app/projects/${p.id}`}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm",
                      isActive
                        ? "bg-ink-100 dark:bg-ink-800 text-ink-900 dark:text-white"
                        : "text-ink-600 dark:text-ink-300 hover:bg-ink-100/70 dark:hover:bg-ink-800/70"
                    )
                  }
                >
                  <span className={cn("h-2 w-2 rounded-full", p.color)} />
                  <span className="truncate flex-1">{p.name}</span>
                  {p.starred ? (
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                  ) : null}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>

      <div
        className={cn(
          "p-3 border-t border-ink-200/70 dark:border-ink-800/70 flex items-center gap-3",
          collapsed && !mobile && "justify-center"
        )}
      >
        <Avatar name={user?.name || "You"} status="online" />
        {(!collapsed || mobile) && (
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium truncate text-ink-900 dark:text-ink-100">
              {user?.name || "You"}
            </div>
            <div className="text-xs text-ink-500 truncate">{user?.email}</div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex shrink-0 sticky top-0 h-screen">
        {content(false)}
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="lg:hidden fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
              onClick={() => setMobileNavOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="absolute inset-y-0 left-0 h-full shadow-2xl"
            >
              {content(true)}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
