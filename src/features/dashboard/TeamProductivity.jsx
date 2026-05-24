import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardBody, CardHeader, CardTitle } from "../../components/ui/Card";
import { teamPerformance } from "../../data/seed";

const colors = ["#3b66ff", "#7c3aed", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];

export default function TeamProductivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team performance</CardTitle>
        <p className="text-xs text-ink-500 mt-0.5">Tasks shipped this month per teammate.</p>
      </CardHeader>
      <CardBody className="pl-1">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={teamPerformance} layout="vertical" margin={{ left: 10, right: 12 }}>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={68}
              />
              <Tooltip
                cursor={{ fill: "rgba(148,163,184,0.08)" }}
                contentStyle={{
                  background: "transparent",
                  border: "none",
                  boxShadow: "none",
                }}
                wrapperClassName="!bg-transparent"
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <div className="rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card px-3 py-2 text-xs">
                      <div className="font-semibold mb-1">{label}</div>
                      <div className="text-ink-500">
                        Tasks: <span className="font-semibold text-ink-900 dark:text-ink-100">{payload[0].value}</span>
                      </div>
                    </div>
                  );
                }}
              />
              <Bar dataKey="tasks" radius={[6, 6, 6, 6]} barSize={14}>
                {teamPerformance.map((_, i) => (
                  <Cell key={i} fill={colors[i % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
