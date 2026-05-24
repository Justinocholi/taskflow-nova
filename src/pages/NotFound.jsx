import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import { Logo } from "../components/common/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-ink-50 dark:bg-ink-950 p-6">
      <div className="text-center max-w-md">
        <Logo />
        <div className="mt-8 text-7xl font-bold bg-gradient-to-r from-brand-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
          404
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-2 text-sm text-ink-500">
          The page you were looking for moved, was deleted, or never existed.
        </p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link to="/"><Button variant="outline">Go home</Button></Link>
          <Link to="/app"><Button>Open app</Button></Link>
        </div>
      </div>
    </div>
  );
}
