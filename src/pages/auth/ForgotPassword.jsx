import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuthStore } from "../../store/useAuthStore";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const request = useAuthStore((s) => s.requestPasswordReset);
  const isLoading = useAuthStore((s) => s.isLoading);

  const onSubmit = async (e) => {
    e.preventDefault();
    await request(email);
    setSent(true);
    toast.success("Reset link sent");
  };

  return (
    <div>
      <Link
        to="/login"
        className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-800 dark:hover:text-ink-200 mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to sign in
      </Link>
      <h2 className="text-2xl font-bold tracking-tight">Reset your password</h2>
      <p className="text-sm text-ink-500 mt-1 mb-6">
        Enter your email and we'll send you a link to reset your password.
      </p>

      {sent ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-4 py-3 text-sm">
          If <span className="font-semibold">{email}</span> matches an account, you'll receive a reset link shortly.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            type="email"
            icon={Mail}
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button type="submit" size="lg" loading={isLoading} className="w-full">
            Send reset link
          </Button>
        </form>
      )}
    </div>
  );
}
