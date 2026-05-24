import React, { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  isSameMonth,
  isSameDay,
  format,
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus, CalendarDays } from "lucide-react";
import Button from "../components/ui/Button";
import { Card, CardBody, CardHeader, CardTitle } from "../components/ui/Card";
import { useTaskStore, PRIORITIES } from "../store/useTaskStore";
import { cn } from "../lib/cn";

export default function Calendar() {
  const [cursor, setCursor] = useState(new Date());
  const [selected, setSelected] = useState(new Date());
  const tasks = useTaskStore((s) => s.tasks);
  const ctx = useOutletContext();

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    const arr = [];
    let d = start;
    while (d <= end) {
      arr.push(d);
      d = addDays(d, 1);
    }
    return arr;
  }, [cursor]);

  const tasksByDay = useMemo(() => {
    const map = {};
    tasks.forEach((t) => {
      if (!t.dueDate) return;
      const key = format(new Date(t.dueDate), "yyyy-MM-dd");
      (map[key] = map[key] || []).push(t);
    });
    return map;
  }, [tasks]);

  const selectedKey = format(selected, "yyyy-MM-dd");
  const todaysTasks = tasksByDay[selectedKey] || [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" /> Calendar
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            {format(cursor, "MMMM yyyy")}
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            See every deadline at a glance.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="md" onClick={() => setCursor(addMonths(cursor, -1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="md" onClick={() => { setCursor(new Date()); setSelected(new Date()); }}>
            Today
          </Button>
          <Button variant="outline" size="md" onClick={() => setCursor(addMonths(cursor, 1))}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button onClick={() => ctx?.openNewTask?.()}><Plus className="h-4 w-4" /> Task</Button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <Card className="overflow-hidden">
          <div className="grid grid-cols-7 border-b border-ink-200/70 dark:border-ink-800/70 text-[11px] uppercase tracking-wider text-ink-500 font-semibold">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div key={d} className="px-2 py-2 text-center">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 auto-rows-fr">
            {days.map((d) => {
              const key = format(d, "yyyy-MM-dd");
              const dayTasks = tasksByDay[key] || [];
              const inMonth = isSameMonth(d, cursor);
              const isToday = isSameDay(d, new Date());
              const isSelected = isSameDay(d, selected);
              return (
                <button
                  key={key}
                  onClick={() => setSelected(d)}
                  className={cn(
                    "group min-h-[96px] p-1.5 text-left border-r border-b border-ink-200/60 dark:border-ink-800/60 transition-colors",
                    !inMonth && "bg-ink-50/40 dark:bg-ink-950/20 text-ink-400",
                    inMonth && "hover:bg-ink-50 dark:hover:bg-ink-800/40",
                    isSelected && "bg-brand-500/5"
                  )}
                >
                  <div className={cn("inline-flex items-center justify-center h-6 w-6 rounded-full text-xs font-semibold", isToday && "bg-brand-500 text-white", !isToday && isSelected && "bg-brand-500/10 text-brand-500")}>
                    {format(d, "d")}
                  </div>
                  <div className="mt-1 space-y-1">
                    {dayTasks.slice(0, 2).map((t) => (
                      <div
                        key={t.id}
                        className={cn(
                          "truncate text-[10.5px] px-1.5 py-0.5 rounded",
                          t.priority === "high" && "bg-rose-500/15 text-rose-700 dark:text-rose-300",
                          t.priority === "medium" && "bg-amber-500/15 text-amber-700 dark:text-amber-300",
                          t.priority === "low" && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        )}
                      >
                        {t.title}
                      </div>
                    ))}
                    {dayTasks.length > 2 && (
                      <div className="text-[10px] text-ink-500">+{dayTasks.length - 2} more</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>
              {format(selected, "EEEE, MMM d")}
            </CardTitle>
            <p className="text-xs text-ink-500 mt-0.5">
              {todaysTasks.length} task{todaysTasks.length === 1 ? "" : "s"} due
            </p>
          </CardHeader>
          <CardBody className="space-y-2">
            <AnimatePresence mode="popLayout">
              {todaysTasks.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6 text-sm text-ink-500"
                >
                  Nothing on this day. Take a breath.
                </motion.div>
              ) : (
                todaysTasks.map((t) => {
                  const priority = PRIORITIES.find((p) => p.id === t.priority);
                  return (
                    <motion.button
                      key={t.id}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      onClick={() => ctx?.openTask?.(t.id)}
                      className="w-full text-left flex gap-3 p-2.5 rounded-xl hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors"
                    >
                      <span className={cn(
                        "h-2 w-2 rounded-full mt-1.5",
                        t.priority === "high" ? "bg-rose-500" : t.priority === "medium" ? "bg-amber-500" : "bg-emerald-500"
                      )} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{t.title}</div>
                        <div className="text-[11px] text-ink-500 mt-0.5">
                          {priority?.label}
                        </div>
                      </div>
                    </motion.button>
                  );
                })
              )}
            </AnimatePresence>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
