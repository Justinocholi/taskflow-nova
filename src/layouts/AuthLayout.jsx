import React, { useEffect } from "react";
import { Outlet, Navigate, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, Zap, ShieldCheck } from "lucide-react";
import { Logo } from "../components/common/Logo";
import { ThemeToggle } from "../components/common/ThemeToggle";
import { useAuthStore } from "../store/useAuthStore";
import { useUiStore } from "../store/useUiStore";

export default function AuthLayout() {
  const user = useAuthStore((s) => s.user);
  const initTheme = useUiStore((s) => s.initTheme);
  const location = useLocation();

  useEffect(() => initTheme(), [initTheme]);

  if (user) return <Navigate to="/app" replace />;

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.05fr_1fr] bg-ink-50 dark:bg-ink-950">
      <div className="flex flex-col p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex">
            <Logo />
          </Link>
          <ThemeToggle />
        </div>
        <div className="flex-1 flex items-center justify-center py-10">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
        <div className="text-xs text-ink-500 flex flex-wrap gap-x-4 gap-y-2 justify-between">
          <span>© {new Date().getFullYear()} TaskFlow Inc.</span>
          <div className="flex gap-4">
            <Link to="/" className="hover:text-ink-700 dark:hover:text-ink-300">Home</Link>
            <Link to="/" className="hover:text-ink-700 dark:hover:text-ink-300">Privacy</Link>
            <Link to="/" className="hover:text-ink-700 dark:hover:text-ink-300">Terms</Link>
          </div>
        </div>
      </div>

      <div className="relative hidden lg:flex overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-violet-600 to-pink-500" />
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-pink-500/30 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-2 text-sm font-medium opacity-90">
            <Sparkles className="h-4 w-4" /> {location.pathname.includes("signup") ? "Get started in seconds" : "Welcome back"}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h1 className="text-4xl xl:text-5xl font-bold leading-[1.05] tracking-tight">
              The modern home for your team's most important work.
            </h1>
            <p className="text-white/80 text-lg max-w-md">
              Plan sprints, run roadmaps, and ship beautiful work with the speed and clarity your team has been missing.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 max-w-lg">
              {[
                { icon: CheckCircle2, label: "Kanban, list & grid", desc: "Switch instantly between views." },
                { icon: Zap, label: "Realtime", desc: "See teammates as they work." },
                { icon: ShieldCheck, label: "SOC 2 ready", desc: "Enterprise-grade security." },
                { icon: Sparkles, label: "AI suggestions", desc: "Smart summaries built-in." },
              ].map((f) => (
                <div
                  key={f.label}
                  className="rounded-2xl p-4 bg-white/10 backdrop-blur-sm border border-white/15"
                >
                  <f.icon className="h-5 w-5 mb-2" />
                  <div className="text-sm font-semibold">{f.label}</div>
                  <div className="text-xs text-white/70">{f.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {["A", "P", "M", "K"].map((c, i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full bg-white/20 backdrop-blur border-2 border-white/40 grid place-items-center text-sm font-semibold"
                >
                  {c}
                </div>
              ))}
            </div>
            <div className="text-sm">
              <span className="font-semibold">+12,000 teams</span>
              <span className="text-white/70"> shipping faster with TaskFlow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
