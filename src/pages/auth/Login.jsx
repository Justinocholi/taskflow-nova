import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuthStore } from "../../store/useAuthStore";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const [email, setEmail] = useState("jordan@taskflow.app");
  const [password, setPassword] = useState("demo1234");
  const [remember, setRemember] = useState(true);
  const [showPwd, setShowPwd] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const ok = await login({ email, password, remember });
    if (ok) {
      toast.success("Welcome back!");
      const to = location.state?.from?.pathname || "/app";
      navigate(to, { replace: true });
    } else {
      toast.error("Please check your credentials.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-100">
          Sign in to TaskFlow
        </h2>
        <p className="text-sm text-ink-500 mt-1">
          Continue with your work email — no card required.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-ink-600 dark:text-ink-300">
            Email
          </label>
          <div className="mt-1">
            <Input
              type="email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-ink-600 dark:text-ink-300">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs text-brand-500 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="mt-1 relative">
            <Input
              type={showPwd ? "text" : "password"}
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-ink-400 hover:text-ink-700 dark:hover:text-ink-200"
              aria-label="Toggle password visibility"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm select-none cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-ink-300 dark:border-ink-700 text-brand-500 focus:ring-brand-500"
          />
          <span className="text-ink-600 dark:text-ink-300">Remember me for 30 days</span>
        </label>

        <Button type="submit" size="lg" loading={isLoading} className="w-full">
          Sign in
        </Button>

        <div className="flex items-center gap-3 my-4">
          <div className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
          <span className="text-xs text-ink-400">or continue with</span>
          <div className="h-px flex-1 bg-ink-200 dark:bg-ink-800" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" size="md" type="button" onClick={() => toast("SSO coming soon")}>
            Google
          </Button>
          <Button variant="outline" size="md" type="button" onClick={() => toast("SSO coming soon")}>
            GitHub
          </Button>
        </div>

        <div className="text-sm text-center text-ink-500 mt-6">
          New to TaskFlow?{" "}
          <Link to="/signup" className="text-brand-500 font-medium hover:underline">
            Create an account
          </Link>
        </div>
      </form>
    </motion.div>
  );
}
