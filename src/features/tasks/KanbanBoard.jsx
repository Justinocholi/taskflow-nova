import React, { useMemo, useState } from "react";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragOverlay,
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Plus } from "lucide-react";
import TaskCard from "./TaskCard";
import { useTaskStore, TASK_STATUSES } from "../../store/useTaskStore";
import { cn } from "../../lib/cn";

function SortableTaskCard({ task, onClick }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className={isDragging ? "z-10" : ""}>
      <TaskCard
        task={task}
        onClick={onClick}
        dragging={isDragging}
        listeners={listeners}
        attributes={attributes}
        setActivatorRef={setActivatorNodeRef}
      />
    </div>
  );
}

function Column({ status, tasks, onTaskClick, onAddTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: `col:${status.id}` });
  return (
    <div className="flex flex-col w-[300px] sm:w-[320px] shrink-0">
      <div className="flex items-center gap-2 px-1 mb-2.5">
        <span className={cn("h-2 w-2 rounded-full", status.accent)} />
        <h3 className="text-sm font-semibold text-ink-800 dark:text-ink-200">
          {status.label}
        </h3>
        <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-ink-100 dark:bg-ink-800 text-[11px] text-ink-500 font-medium">
          {tasks.length}
        </span>
        <button
          onClick={() => onAddTask(status.id)}
          className="ml-auto h-6 w-6 inline-flex items-center justify-center rounded-md text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 hover:text-ink-700 dark:hover:text-ink-200"
          aria-label={`Add task to ${status.label}`}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          "flex-1 rounded-2xl border border-ink-200/70 dark:border-ink-800/70 bg-ink-50/60 dark:bg-ink-900/40 p-2 min-h-[140px] transition-colors",
          isOver && "border-brand-500/60 bg-brand-500/5"
        )}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-2">
            {tasks.map((t) => (
              <SortableTaskCard key={t.id} task={t} onClick={() => onTaskClick(t.id)} />
            ))}
            {tasks.length === 0 && (
              <div className="text-center text-xs text-ink-400 py-6 border-2 border-dashed border-ink-200 dark:border-ink-800 rounded-xl">
                Drop tasks here
              </div>
            )}
          </div>
        </SortableContext>
        <button
          onClick={() => onAddTask(status.id)}
          className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-ink-500 hover:text-brand-500 hover:bg-brand-500/5 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" /> Add task
        </button>
      </div>
    </div>
  );
}

export default function KanbanBoard({ tasks, onTaskClick, onAddTask }) {
  const moveTask = useTaskStore((s) => s.moveTask);
  const [activeId, setActiveId] = useState(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const grouped = useMemo(() => {
    const map = {};
    TASK_STATUSES.forEach((s) => (map[s.id] = []));
    tasks.forEach((t) => {
      if (map[t.status]) map[t.status].push(t);
    });
    return map;
  }, [tasks]);

  const findContainer = (id) => {
    if (typeof id === "string" && id.startsWith("col:"))
      return id.replace("col:", "");
    const task = tasks.find((t) => t.id === id);
    return task?.status;
  };

  const onDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (!over) return;
    const from = findContainer(active.id);
    const to = findContainer(over.id);
    if (!from || !to) return;
    if (from === to) return; // in-column reordering is visual only
    moveTask(active.id, to);
  };

  const activeTask = tasks.find((t) => t.id === activeId);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={({ active }) => setActiveId(active.id)}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 px-1 -mx-1 snap-x">
        {TASK_STATUSES.map((status) => (
          <Column
            key={status.id}
            status={status}
            tasks={grouped[status.id]}
            onTaskClick={onTaskClick}
            onAddTask={onAddTask}
          />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? (
          <div className="opacity-95 scale-[1.02] rotate-1">
            <TaskCard task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
