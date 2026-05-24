import React from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import StatCards from "../features/dashboard/StatCards";
import ProductivityChart from "../features/dashboard/ProductivityChart";
import ActivityFeed from "../features/dashboard/ActivityFeed";
import RecentProjects from "../features/dashboard/RecentProjects";
import TeamProductivity from "../features/dashboard/TeamProductivity";
import UpcomingTasks from "../features/dashboard/UpcomingTasks";
import Button from "../components/ui/Button";
import { useAuthStore } from "../store/useAuthStore";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 5) return "Hello, night owl";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 22) return "Good evening";
  return "Up late";
};

export default function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const ctx = useOutletContext();
  const first = user?.name?.split(" ")[0] || "there";

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5" /> Dashboard
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
            {greeting()}, {first} 👋
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Here's how your team is shipping today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="md">
            Share report
          </Button>
          <Button size="md" onClick={() => ctx?.openNewTask?.()}>
            <Plus className="h-4 w-4" /> New task
          </Button>
        </div>
      </motion.div>

      <StatCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ProductivityChart />
          <RecentProjects />
        </div>
        <div className="space-y-6">
          <UpcomingTasks />
          <TeamProductivity />
        </div>
      </div>

      <ActivityFeed />
    </div>
  );
}
