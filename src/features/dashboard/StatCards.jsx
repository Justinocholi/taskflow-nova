import React from "react";
import {
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  Clock,
  Target,
  Flame,
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { cn } from "../../lib/cn";

const items = [
  { id: "completed", label: "Tasks completed", value: 142, delta: 18, deltaType: "up", icon: CheckCircle2, accent: "from-emerald-400 to-teal-500" },
  { id: "in_progress", label: "In progress", value: 24, delta: 4, deltaType: "up", icon: Clock, accent: "from-amber-400 to-orange-500" },
  { id: "focus", label: "Focus hours", value: "27h", delta: 6, deltaType: "up", icon: Target, accent: "from-brand-400 to-violet-500" },
  { id: "streak", label: "Productivity streak", value: "12 days", delta: 1, deltaType: "down", icon: Flame, accent: "from-pink-500 to-rose-500" },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {items.map((s) => (
        <Card key={s.id} className="p-4 sm:p-5 overflow-hidden relative">
          <div
            className={cn(
              "absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-20 blur-2xl",
              s.accent
            )}
          />
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-medium text-ink-500">{s.label}</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                {s.value}
              </div>
            </div>
            <div
              className={cn(
                "h-9 w-9 rounded-xl grid place-items-center text-white bg-gradient-to-br",
                s.accent
              )}
            >
              <s.icon className="h-4 w-4" />
            </div>
          </div>
          <div
            className={cn(
              "mt-3 inline-flex items-center gap-1 text-xs font-medium",
              s.deltaType === "up" ? "text-emerald-500" : "text-rose-500"
            )}
          >
            {s.deltaType === "up" ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {s.delta}% vs last week
          </div>
        </Card>
      ))}
    </div>
  );
}
