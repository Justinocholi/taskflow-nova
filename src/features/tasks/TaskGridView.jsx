import React from "react";
import TaskCard from "./TaskCard";

export default function TaskGridView({ tasks, onTaskClick }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} onClick={() => onTaskClick(t.id)} />
      ))}
    </div>
  );
}
