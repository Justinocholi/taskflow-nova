import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { Card, CardBody, CardHeader, CardTitle } from "../../components/ui/Card";
import { productivityWeekly, completionTrend } from "../../data/seed";
import { cn } from "../../lib/cn";

const ranges = [
  { id: "week", label: "Week", data: productivityWeekly, xKey: "day" },
  { id: "month", label: "30 days", data: completionTrend, xKey: "day" },
];

export default function ProductivityChart() {
  const [range, setRange] = useState("week");
  const cfg = ranges.find((r) => r.id === range);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex items-start justify-between">
        <div>
          <CardTitle>Productivity overview</CardTitle>
          <p className="text-xs text-ink-500 mt-0.5">
            Tasks created vs completed across your team.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-ink-200 dark:border-ink-800 p-0.5 text-xs">
          {ranges.map((r) => (
            <button
              key={r.id}
              onClick={() => setRange(r.id)}
              className={cn(
                "px-2.5 py-1 rounded-md font-medium",
                range === r.id
                  ? "bg-brand-500 text-white"
                  : "text-ink-500 hover:text-ink-800 dark:hover:text-ink-200"
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardBody className="px-2 sm:px-3">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {range === "week" ? (
              <AreaChart data={cfg.data} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
                <defs>
                  <linearGradient id="g-completed" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3b66ff" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#3b66ff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g-created" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey={cfg.xKey} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={28} />
                <Tooltip content={<TooltipBox />} />
                <Area type="monotone" dataKey="completed" stroke="#3b66ff" strokeWidth={2.5} fill="url(#g-completed)" />
                <Area type="monotone" dataKey="created" stroke="#a855f7" strokeWidth={2} fill="url(#g-created)" />
              </AreaChart>
            ) : (
              <LineChart data={cfg.data} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey={cfg.xKey} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={28} />
                <Tooltip content={<TooltipBox />} />
                <Line type="monotone" dataKey="completed" stroke="#3b66ff" strokeWidth={2.5} dot={false} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}

function TooltipBox({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card px-3 py-2 text-xs">
      <div className="font-semibold text-ink-700 dark:text-ink-200 mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize text-ink-500">{p.dataKey}</span>
          <span className="ml-auto font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
}
