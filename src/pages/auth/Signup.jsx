import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuthStore } from "../../store/useAuthStore";

export default function Signup() {
  const navigate = useNavigate();
  const signup = useAuthStore((s) => s.signup);
  const isLoading = useAuthStore((s) => s.isLoading);
  const [form, setForm] = useState({
    name: "Alex Rivera",
    email: "alex@taskflow.app",
    password: "supersecret",
  });

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const ok = await signup(form);
    if (ok) {
      toast.success("Workspace created — welcome to TaskFlow!");
      navigate("/app", { replace: true });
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
          Create your TaskFlow workspace
        </h2>
        <p className="text-sm text-ink-500 mt-1">
          Free for up to 10 teammates. Upgrade any time.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Full name">
          <Input
            name="name"
            icon={User}
            value={form.name}
            onChange={onChange}
            placeholder="Your name"
            required
          />
        </Field>
        <Field label="Work email">
          <Input
            name="email"
            type="email"
            icon={Mail}
            value={form.email}
            onChange={onChange}
            placeholder="you@company.com"
            required
          />
        </Field>
        <Field label="Password">
          <Input
            name="password"
            type="password"
            icon={Lock}
            value={form.password}
            onChange={onChange}
            placeholder="At least 8 characters"
            required
            minLength={8}
          />
        </Field>

        <Button type="submit" size="lg" loading={isLoading} className="w-full">
          Create workspace
        </Button>

        <p className="text-xs text-ink-500 text-center">
          By signing up you agree to our{" "}
          <Link className="underline" to="/">Terms</Link> and{" "}
          <Link className="underline" to="/">Privacy Policy</Link>.
        </p>

        <div className="text-sm text-center text-ink-500 pt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-brand-500 font-medium hover:underline">
            Sign in
          </Link>
        </div>
      </form>
    </motion.div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-ink-600 dark:text-ink-300">
        {label}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
