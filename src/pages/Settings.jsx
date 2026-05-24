import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Palette,
  ShieldCheck,
  KeyRound,
  Link as LinkIcon,
  Trash2,
  Sun,
  Moon,
  Monitor,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { useAuthStore } from "../store/useAuthStore";
import { useUiStore } from "../store/useUiStore";
import { cn } from "../lib/cn";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "preferences", label: "Preferences", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "integrations", label: "Integrations", icon: LinkIcon },
  { id: "danger", label: "Danger zone", icon: Trash2 },
];

export default function Settings() {
  const [section, setSection] = useState("profile");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1200px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="text-xs text-brand-500 font-semibold uppercase tracking-wider">Account</div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">Settings</h1>
        <p className="text-sm text-ink-500 mt-1">
          Manage your profile, workspace and preferences.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <Card className="p-2 h-fit">
          <nav className="space-y-0.5">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                  section === s.id
                    ? "bg-brand-500/10 text-brand-600 dark:text-brand-300 font-medium"
                    : "text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800/60"
                )}
              >
                <s.icon className="h-4 w-4" />
                {s.label}
              </button>
            ))}
          </nav>
        </Card>

        <div className="space-y-6">
          {section === "profile" && <ProfileSection />}
          {section === "preferences" && <PreferencesSection />}
          {section === "notifications" && <NotificationsSection />}
          {section === "security" && <SecuritySection />}
          {section === "integrations" && <IntegrationsSection />}
          {section === "danger" && <DangerSection />}
        </div>
      </div>
    </div>
  );
}

function PanelHeader({ title, desc }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <p className="text-sm text-ink-500 mt-0.5">{desc}</p>
    </div>
  );
}

function ProfileSection() {
  const user = useAuthStore((s) => s.user);
  const update = useAuthStore((s) => s.updateProfile);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    title: user?.title || "",
  });

  const save = (e) => {
    e.preventDefault();
    update(form);
    toast.success("Profile updated");
  };

  return (
    <Card className="p-6">
      <PanelHeader title="Profile" desc="This is how you'll appear across TaskFlow." />
      <form onSubmit={save} className="space-y-5">
        <div className="flex items-center gap-4">
          <Avatar name={form.name || "You"} size="xl" />
          <div>
            <Button variant="outline" size="sm" type="button">Upload photo</Button>
            <div className="text-xs text-ink-500 mt-1.5">PNG or JPG up to 2 MB</div>
          </div>
        </div>
        <Field label="Full name">
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="Email">
          <Input value={form.email} type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label="Role">
          <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="What you do here" />
        </Field>
        <div className="flex justify-end">
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </Card>
  );
}

function PreferencesSection() {
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const options = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ];
  return (
    <Card className="p-6">
      <PanelHeader title="Preferences" desc="Personalize TaskFlow to fit your workflow." />
      <div className="space-y-6">
        <div>
          <div className="text-sm font-medium mb-2">Theme</div>
          <div className="grid grid-cols-3 gap-3">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                className={cn(
                  "rounded-xl border p-4 text-left transition-colors",
                  theme === opt.id
                    ? "border-brand-500 bg-brand-500/5"
                    : "border-ink-200 dark:border-ink-800 hover:border-brand-500/40"
                )}
              >
                <div className="flex items-center justify-between">
                  <opt.icon className="h-4 w-4 text-ink-500" />
                  {theme === opt.id && <CheckCircle2 className="h-4 w-4 text-brand-500" />}
                </div>
                <div className="mt-3 font-medium text-sm">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        <Toggle label="Compact mode" desc="Denser layouts and smaller spacing across the app." />
        <Toggle label="Show weekends on calendar" desc="Display Saturday and Sunday on calendar views." defaultOn />
        <Toggle label="Reduce motion" desc="Limit non-essential animations and transitions." />
      </div>
    </Card>
  );
}

function NotificationsSection() {
  return (
    <Card className="p-6">
      <PanelHeader title="Notifications" desc="Choose what you want to hear about." />
      <div className="space-y-4">
        <Toggle label="Mentions" desc="When someone @mentions you in a task or comment." defaultOn />
        <Toggle label="Assignments" desc="When you're added as an assignee." defaultOn />
        <Toggle label="Due dates" desc="Get reminders before deadlines arrive." defaultOn />
        <Toggle label="Activity digest" desc="A daily summary of what changed in your workspace." />
        <Toggle label="Marketing emails" desc="Product updates and tips. We promise to keep it short." />
      </div>
    </Card>
  );
}

function SecuritySection() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <PanelHeader title="Password" desc="Update your password regularly to keep your account secure." />
        <div className="space-y-3 max-w-md">
          <Field label="Current password"><Input type="password" /></Field>
          <Field label="New password"><Input type="password" /></Field>
          <Field label="Confirm new password"><Input type="password" /></Field>
          <Button onClick={() => toast.success("Password updated")} className="mt-1">
            <KeyRound className="h-4 w-4" /> Update password
          </Button>
        </div>
      </Card>
      <Card className="p-6">
        <PanelHeader title="Two-factor authentication" desc="Add an extra layer of security to your account." />
        <div className="flex items-center justify-between">
          <div className="text-sm text-ink-500">2FA is currently <span className="text-ink-800 dark:text-ink-200 font-medium">off</span>.</div>
          <Button variant="outline">Enable 2FA</Button>
        </div>
      </Card>
    </div>
  );
}

function IntegrationsSection() {
  const apps = [
    { name: "Slack", desc: "Send notifications to your channels.", connected: true },
    { name: "GitHub", desc: "Link branches and PRs to tasks.", connected: true },
    { name: "Figma", desc: "Embed designs in task descriptions.", connected: false },
    { name: "Google Calendar", desc: "Sync deadlines two-way.", connected: false },
    { name: "Zoom", desc: "Schedule standups from a task.", connected: false },
    { name: "Linear", desc: "Mirror tickets and triage.", connected: false },
  ];
  return (
    <Card className="p-6">
      <PanelHeader title="Integrations" desc="Connect the tools your team already uses." />
      <div className="grid sm:grid-cols-2 gap-3">
        {apps.map((a) => (
          <div
            key={a.name}
            className="rounded-xl border border-ink-200/70 dark:border-ink-800/70 p-4 flex items-start gap-3"
          >
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 text-white grid place-items-center font-bold">
              {a.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <div className="font-semibold text-sm">{a.name}</div>
                {a.connected && <Badge tone="success" dot>Connected</Badge>}
              </div>
              <p className="text-xs text-ink-500 mt-0.5">{a.desc}</p>
            </div>
            <Button variant={a.connected ? "outline" : "primary"} size="sm">
              {a.connected ? "Manage" : "Connect"}
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DangerSection() {
  return (
    <Card className="p-6 border-rose-500/40">
      <PanelHeader
        title="Danger zone"
        desc="These actions are permanent. Please be sure."
      />
      <div className="space-y-3">
        <Row title="Export workspace data" desc="Download a JSON archive of everything in this workspace.">
          <Button variant="outline">Request export</Button>
        </Row>
        <Row title="Leave workspace" desc="Remove yourself from this workspace. You'll lose access immediately.">
          <Button variant="outline">Leave</Button>
        </Row>
        <Row title="Delete account" desc="Permanently delete your TaskFlow account and all associated data.">
          <Button variant="danger">
            <Trash2 className="h-4 w-4" /> Delete account
          </Button>
        </Row>
      </div>
    </Card>
  );
}

function Row({ title, desc, children }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-200/70 dark:border-ink-800/70 p-4">
      <div>
        <div className="font-medium text-sm">{title}</div>
        <p className="text-xs text-ink-500 mt-0.5">{desc}</p>
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-ink-600 dark:text-ink-300">{label}</label>
      <div className="mt-1">{children}</div>
    </div>
  );
}

function Toggle({ label, desc, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b last:border-0 border-ink-200/60 dark:border-ink-800/60">
      <div>
        <div className="text-sm font-medium">{label}</div>
        {desc && <p className="text-xs text-ink-500 mt-0.5">{desc}</p>}
      </div>
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
          on ? "bg-brand-500" : "bg-ink-200 dark:bg-ink-800"
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
            on ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}
