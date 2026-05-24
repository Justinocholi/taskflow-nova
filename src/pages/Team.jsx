import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Mail, Copy } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardBody } from "../components/ui/Card";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { Input, Select } from "../components/ui/Input";
import Modal from "../components/ui/Modal";
import { useTaskStore } from "../store/useTaskStore";
import { teamPerformance } from "../data/seed";

export default function Team() {
  const members = useTaskStore((s) => s.members);
  const tasks = useTaskStore((s) => s.tasks);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invite, setInvite] = useState({ email: "", role: "Member" });

  const inviteMember = (e) => {
    e?.preventDefault?.();
    if (!invite.email) return;
    toast.success(`Invitation sent to ${invite.email}`);
    setInvite({ email: "", role: "Member" });
    setInviteOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider">Team</div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Members & roles
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {members.length} teammates · 2 pending invites
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => {
              navigator.clipboard?.writeText("https://taskflow.app/invite/abc123");
              toast.success("Invite link copied");
            }}
          >
            <Copy className="h-4 w-4" /> Copy invite link
          </Button>
          <Button onClick={() => setInviteOpen(true)}>
            <Plus className="h-4 w-4" /> Invite
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Members", value: members.length },
          { label: "Pending invites", value: 2 },
          { label: "Roles configured", value: 4 },
          { label: "Active today", value: members.filter((m) => m.status === "online").length },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <div className="text-xs text-ink-500">{s.label}</div>
            <div className="mt-1 text-2xl font-bold">{s.value}</div>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Workspace members</CardTitle>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="rounded-xl border border-ink-200/70 dark:border-ink-800/70 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-3 px-4 py-2.5 text-[11px] uppercase tracking-wider text-ink-500 font-semibold border-b border-ink-200/70 dark:border-ink-800/70 bg-ink-50/60 dark:bg-ink-950/40">
              <div className="col-span-5">Member</div>
              <div className="col-span-2">Role</div>
              <div className="col-span-3">Email</div>
              <div className="col-span-1">Tasks</div>
              <div className="col-span-1 text-right">Status</div>
            </div>
            <ul className="divide-y divide-ink-200/70 dark:divide-ink-800/70">
              {members.map((m) => {
                const count = tasks.filter((t) => t.assigneeIds.includes(m.id)).length;
                return (
                  <li
                    key={m.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 px-4 py-3 hover:bg-ink-50 dark:hover:bg-ink-800/40"
                  >
                    <div className="md:col-span-5 flex items-center gap-3 min-w-0">
                      <Avatar name={m.name} status={m.status} />
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">{m.name}</div>
                        <div className="text-xs text-ink-500 truncate">{m.title}</div>
                      </div>
                    </div>
                    <div className="md:col-span-2 flex items-center">
                      <Badge tone={m.role === "Owner" ? "brand" : m.role === "Admin" ? "violet" : "default"}>
                        {m.role}
                      </Badge>
                    </div>
                    <div className="md:col-span-3 flex items-center text-sm text-ink-500 truncate">
                      {m.email}
                    </div>
                    <div className="md:col-span-1 flex items-center text-sm font-medium">{count}</div>
                    <div className="md:col-span-1 flex items-center md:justify-end">
                      <span
                        className={`text-xs capitalize ${
                          m.status === "online"
                            ? "text-emerald-500"
                            : m.status === "away"
                            ? "text-amber-500"
                            : "text-ink-400"
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top contributors this month</CardTitle>
        </CardHeader>
        <CardBody className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-0">
          {teamPerformance.map((m, i) => (
            <div
              key={m.name}
              className="rounded-xl border border-ink-200/70 dark:border-ink-800/70 p-4 bg-white dark:bg-ink-900"
            >
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-lg bg-brand-500/10 text-brand-500 grid place-items-center font-bold">
                  {i + 1}
                </span>
                <Avatar name={m.name} />
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{m.name}</div>
                  <div className="text-xs text-ink-500">
                    {m.tasks} tasks · {m.focus}h focus
                  </div>
                </div>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-violet-500 rounded-full"
                  style={{ width: `${(m.tasks / 40) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </CardBody>
      </Card>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite teammates"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button onClick={inviteMember}>Send invite</Button>
          </>
        }
      >
        <form onSubmit={inviteMember} className="space-y-3">
          <div>
            <label className="text-xs font-medium text-ink-600 dark:text-ink-300">Work email</label>
            <Input
              type="email"
              icon={Mail}
              placeholder="teammate@company.com"
              value={invite.email}
              onChange={(e) => setInvite({ ...invite, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-600 dark:text-ink-300">Role</label>
            <Select
              value={invite.role}
              onChange={(e) => setInvite({ ...invite, role: e.target.value })}
              className="w-full"
            >
              <option>Member</option>
              <option>Admin</option>
              <option>Viewer</option>
            </Select>
          </div>
          <div className="rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-50/40 dark:bg-ink-950/40 p-3 text-xs text-ink-500">
            They'll get an email invite. They can join your workspace immediately — no admin approval needed.
          </div>
        </form>
      </Modal>
    </div>
  );
}
