import React, { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  Calendar,
  Tag,
  Users,
  Flag,
  CheckSquare,
  Trash2,
  Send,
  Plus,
  FolderKanban,
} from "lucide-react";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/Input";
import { Avatar } from "../../components/ui/Avatar";
import { useTaskStore, TASK_STATUSES, PRIORITIES } from "../../store/useTaskStore";
import { formatRelative } from "../../lib/format";
import { cn } from "../../lib/cn";

const emptyTask = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  projectId: null,
  assigneeIds: [],
  labels: [],
  dueDate: "",
};

export default function TaskModal({ open, taskId, onClose }) {
  const tasks = useTaskStore((s) => s.tasks);
  const projects = useTaskStore((s) => s.projects);
  const members = useTaskStore((s) => s.members);
  const labels = useTaskStore((s) => s.labels);

  const createTask = useTaskStore((s) => s.createTask);
  const updateTask = useTaskStore((s) => s.updateTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const toggleChecklist = useTaskStore((s) => s.toggleChecklist);
  const addChecklistItem = useTaskStore((s) => s.addChecklistItem);
  const addComment = useTaskStore((s) => s.addComment);

  const existing = useMemo(
    () => tasks.find((t) => t.id === taskId),
    [tasks, taskId]
  );
  const isEdit = Boolean(existing);

  const [draft, setDraft] = useState(emptyTask);
  const [commentText, setCommentText] = useState("");
  const [newItem, setNewItem] = useState("");

  useEffect(() => {
    if (!open) return;
    setCommentText("");
    setNewItem("");
    if (existing) {
      setDraft({
        title: existing.title,
        description: existing.description,
        status: existing.status,
        priority: existing.priority,
        projectId: existing.projectId,
        assigneeIds: existing.assigneeIds,
        labels: existing.labels,
        dueDate: existing.dueDate ? existing.dueDate.slice(0, 10) : "",
      });
    } else {
      setDraft({ ...emptyTask, projectId: projects[0]?.id });
    }
  }, [open, existing, projects]);

  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));

  const save = () => {
    if (!draft.title.trim()) {
      toast.error("Title is required");
      return;
    }
    const payload = {
      ...draft,
      dueDate: draft.dueDate ? new Date(draft.dueDate).toISOString() : null,
    };
    if (isEdit) {
      updateTask(existing.id, payload);
      toast.success("Task updated");
    } else {
      createTask(payload);
      toast.success("Task created");
    }
    onClose?.();
  };

  const remove = () => {
    if (!existing) return;
    if (!window.confirm("Delete this task? This can't be undone.")) return;
    deleteTask(existing.id);
    toast.success("Task deleted");
    onClose?.();
  };

  const toggleAssignee = (id) =>
    set({
      assigneeIds: draft.assigneeIds.includes(id)
        ? draft.assigneeIds.filter((i) => i !== id)
        : [...draft.assigneeIds, id],
    });

  const toggleLabel = (id) =>
    set({
      labels: draft.labels.includes(id)
        ? draft.labels.filter((i) => i !== id)
        : [...draft.labels, id],
    });

  const onAddChecklist = () => {
    if (!newItem.trim() || !existing) return;
    addChecklistItem(existing.id, newItem.trim());
    setNewItem("");
  };

  const onAddComment = () => {
    if (!commentText.trim() || !existing) return;
    addComment(existing.id, commentText.trim());
    setCommentText("");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Task details" : "Create task"}
      size="xl"
      footer={
        <>
          {isEdit && (
            <Button variant="ghost" onClick={remove} className="mr-auto !text-rose-500">
              <Trash2 className="h-4 w-4" /> Delete
            </Button>
          )}
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={save}>{isEdit ? "Save changes" : "Create task"}</Button>
        </>
      }
    >
      <div className="grid md:grid-cols-[1fr_240px] gap-6">
        <div className="space-y-4 min-w-0">
          <input
            value={draft.title}
            onChange={(e) => set({ title: e.target.value })}
            placeholder="Task title"
            className="w-full text-xl font-semibold bg-transparent outline-none placeholder:text-ink-400 text-ink-900 dark:text-ink-100"
            autoFocus
          />
          <Textarea
            value={draft.description}
            onChange={(e) => set({ description: e.target.value })}
            placeholder="Describe what needs to happen…"
            rows={4}
          />

          {isEdit && (
            <section>
              <SectionTitle icon={CheckSquare}>
                Checklist {existing.checklist.length ? `(${existing.checklist.filter((c) => c.done).length}/${existing.checklist.length})` : ""}
              </SectionTitle>
              <div className="space-y-1.5">
                {existing.checklist.map((c) => (
                  <label
                    key={c.id}
                    className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-ink-50 dark:hover:bg-ink-800/60 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={c.done}
                      onChange={() => toggleChecklist(existing.id, c.id)}
                      className="h-4 w-4 rounded text-brand-500 focus:ring-brand-500 border-ink-300 dark:border-ink-700"
                    />
                    <span className={cn("text-sm", c.done && "line-through text-ink-400")}>
                      {c.text}
                    </span>
                  </label>
                ))}
                <div className="flex gap-2 mt-2">
                  <Input
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onAddChecklist()}
                    placeholder="Add a checklist item"
                  />
                  <Button variant="outline" onClick={onAddChecklist}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </section>
          )}

          {isEdit && (
            <section>
              <SectionTitle icon={Send}>Comments ({existing.comments.length})</SectionTitle>
              <div className="space-y-3">
                {existing.comments.map((c) => {
                  const author = members.find((m) => m.id === c.authorId);
                  return (
                    <div key={c.id} className="flex gap-2.5">
                      <Avatar name={author?.name || "?"} size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{author?.name}</span>
                          <span className="text-xs text-ink-500">{formatRelative(c.at)}</span>
                        </div>
                        <p className="text-sm text-ink-700 dark:text-ink-200 mt-0.5">
                          {c.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div className="flex gap-2 items-start">
                  <Avatar name="You" size="sm" />
                  <div className="flex-1 flex gap-2">
                    <Textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write a comment… (use @ to mention)"
                      rows={2}
                    />
                  </div>
                  <Button onClick={onAddComment}><Send className="h-4 w-4" /></Button>
                </div>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <SidebarField icon={Flag} label="Status">
            <Select value={draft.status} onChange={(e) => set({ status: e.target.value })} className="w-full">
              {TASK_STATUSES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </Select>
          </SidebarField>

          <SidebarField icon={Flag} label="Priority">
            <Select value={draft.priority} onChange={(e) => set({ priority: e.target.value })} className="w-full">
              {PRIORITIES.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </Select>
          </SidebarField>

          <SidebarField icon={FolderKanban} label="Project">
            <Select value={draft.projectId || ""} onChange={(e) => set({ projectId: e.target.value })} className="w-full">
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </Select>
          </SidebarField>

          <SidebarField icon={Calendar} label="Due date">
            <Input
              type="date"
              value={draft.dueDate}
              onChange={(e) => set({ dueDate: e.target.value })}
            />
          </SidebarField>

          <SidebarField icon={Users} label="Assignees">
            <div className="flex flex-wrap gap-1.5">
              {members.map((m) => {
                const on = draft.assigneeIds.includes(m.id);
                return (
                  <button
                    key={m.id}
                    onClick={() => toggleAssignee(m.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] border transition-colors",
                      on
                        ? "bg-brand-500/10 border-brand-500/40 text-brand-600 dark:text-brand-300"
                        : "border-ink-200 dark:border-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
                    )}
                  >
                    <Avatar name={m.name} size="xs" />
                    {m.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </SidebarField>

          <SidebarField icon={Tag} label="Labels">
            <div className="flex flex-wrap gap-1.5">
              {labels.map((l) => {
                const on = draft.labels.includes(l.id);
                return (
                  <button
                    key={l.id}
                    onClick={() => toggleLabel(l.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] border transition-colors",
                      on
                        ? "bg-ink-100 dark:bg-ink-800 border-ink-300 dark:border-ink-700 text-ink-900 dark:text-ink-100"
                        : "border-ink-200 dark:border-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", l.color)} />
                    {l.name}
                  </button>
                );
              })}
            </div>
          </SidebarField>
        </aside>
      </div>
    </Modal>
  );
}

function SidebarField({ icon: Icon, label, children }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ink-500 font-semibold mb-1.5">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      {children}
    </div>
  );
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <Icon className="h-4 w-4 text-ink-500" />
      <h4 className="text-sm font-semibold text-ink-800 dark:text-ink-200">
        {children}
      </h4>
    </div>
  );
}
