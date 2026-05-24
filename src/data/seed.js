// Seed data for TaskFlow demo experience.
// Pure data — no side effects. Stores hydrate from this when no
// persisted state exists in localStorage.

const today = new Date();
const offset = (days) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return d.toISOString();
};

export const seedWorkspaces = [
  {
    id: "ws_acme",
    name: "Acme Studio",
    slug: "acme",
    plan: "Business",
    color: "from-brand-500 to-violet-500",
  },
  {
    id: "ws_lumen",
    name: "Lumen Labs",
    slug: "lumen",
    plan: "Pro",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "ws_personal",
    name: "Personal",
    slug: "personal",
    plan: "Free",
    color: "from-pink-500 to-orange-500",
  },
];

export const seedMembers = [
  { id: "u_jordan", name: "Jordan Avery", role: "Owner", email: "jordan@taskflow.app", status: "online", title: "Founder & PM" },
  { id: "u_priya", name: "Priya Shah", role: "Admin", email: "priya@taskflow.app", status: "online", title: "Lead Designer" },
  { id: "u_mateo", name: "Mateo Garcia", role: "Member", email: "mateo@taskflow.app", status: "away", title: "Senior Engineer" },
  { id: "u_amelia", name: "Amelia Chen", role: "Member", email: "amelia@taskflow.app", status: "online", title: "Product Marketing" },
  { id: "u_kai", name: "Kai Anderson", role: "Member", email: "kai@taskflow.app", status: "offline", title: "Frontend Engineer" },
  { id: "u_sara", name: "Sara Whitfield", role: "Viewer", email: "sara@taskflow.app", status: "online", title: "Customer Success" },
  { id: "u_noah", name: "Noah Patel", role: "Member", email: "noah@taskflow.app", status: "online", title: "Data Engineer" },
];

export const seedProjects = [
  {
    id: "p_website",
    name: "Website Redesign",
    key: "WEB",
    color: "bg-brand-500",
    description: "Rebuild marketing site with refreshed brand and motion system.",
    progress: 64,
    members: ["u_jordan", "u_priya", "u_mateo", "u_amelia"],
    dueDate: offset(14),
    starred: true,
  },
  {
    id: "p_mobile",
    name: "Mobile App v2",
    key: "MOB",
    color: "bg-violet-500",
    description: "Cross-platform release with offline support and push notifications.",
    progress: 41,
    members: ["u_mateo", "u_kai", "u_noah"],
    dueDate: offset(28),
    starred: true,
  },
  {
    id: "p_growth",
    name: "Q3 Growth Sprint",
    key: "GROW",
    color: "bg-emerald-500",
    description: "Lifecycle email, referral program and onboarding experiments.",
    progress: 78,
    members: ["u_amelia", "u_sara", "u_jordan"],
    dueDate: offset(7),
    starred: false,
  },
  {
    id: "p_platform",
    name: "Platform Reliability",
    key: "PLAT",
    color: "bg-orange-500",
    description: "SLO dashboard, alerting overhaul and incident response playbook.",
    progress: 32,
    members: ["u_mateo", "u_noah", "u_kai"],
    dueDate: offset(45),
    starred: false,
  },
];

export const seedLabels = [
  { id: "l_design", name: "Design", color: "bg-pink-500" },
  { id: "l_eng", name: "Engineering", color: "bg-brand-500" },
  { id: "l_research", name: "Research", color: "bg-violet-500" },
  { id: "l_growth", name: "Growth", color: "bg-emerald-500" },
  { id: "l_bug", name: "Bug", color: "bg-rose-500" },
  { id: "l_docs", name: "Docs", color: "bg-amber-500" },
];

export const seedTasks = [
  {
    id: "t_1",
    title: "Design new pricing page hero",
    description:
      "Explore three layout directions for the pricing hero with a focus on credibility and clarity.",
    status: "todo",
    priority: "high",
    projectId: "p_website",
    assigneeIds: ["u_priya", "u_amelia"],
    labels: ["l_design", "l_growth"],
    dueDate: offset(3),
    createdAt: offset(-4),
    attachments: 2,
    comments: [
      { id: "c1", authorId: "u_jordan", body: "Love direction B — let's push that further.", at: offset(-1) },
    ],
    checklist: [
      { id: "k1", text: "Mood board", done: true },
      { id: "k2", text: "Hero variants v1", done: true },
      { id: "k3", text: "Pick direction", done: false },
    ],
  },
  {
    id: "t_2",
    title: "Implement workspace switcher",
    description:
      "Add command palette + sidebar quick switcher with keyboard shortcuts (⌘K).",
    status: "in_progress",
    priority: "high",
    projectId: "p_website",
    assigneeIds: ["u_kai"],
    labels: ["l_eng"],
    dueDate: offset(2),
    createdAt: offset(-7),
    attachments: 0,
    comments: [],
    checklist: [
      { id: "k1", text: "Wire shortcut", done: true },
      { id: "k2", text: "Animate transitions", done: false },
    ],
  },
  {
    id: "t_3",
    title: "Mobile onboarding flow",
    description:
      "Five-step onboarding with progress indicator, optional skip, and analytics events.",
    status: "in_progress",
    priority: "medium",
    projectId: "p_mobile",
    assigneeIds: ["u_mateo", "u_priya"],
    labels: ["l_design", "l_eng"],
    dueDate: offset(6),
    createdAt: offset(-10),
    attachments: 4,
    comments: [
      { id: "c1", authorId: "u_priya", body: "Pushed Figma updates v3.", at: offset(-2) },
    ],
    checklist: [],
  },
  {
    id: "t_4",
    title: "Referral program landing test",
    description:
      "Run a 50/50 split on the hero CTA copy and measure activation lift.",
    status: "review",
    priority: "medium",
    projectId: "p_growth",
    assigneeIds: ["u_amelia"],
    labels: ["l_growth", "l_research"],
    dueDate: offset(1),
    createdAt: offset(-6),
    attachments: 1,
    comments: [],
    checklist: [
      { id: "k1", text: "Define metric", done: true },
      { id: "k2", text: "Build variant", done: true },
      { id: "k3", text: "QA tracking", done: true },
    ],
  },
  {
    id: "t_5",
    title: "Build SLO dashboard",
    description: "Stream latency + error rate from production into a public status page.",
    status: "todo",
    priority: "high",
    projectId: "p_platform",
    assigneeIds: ["u_noah"],
    labels: ["l_eng"],
    dueDate: offset(10),
    createdAt: offset(-3),
    attachments: 0,
    comments: [],
    checklist: [],
  },
  {
    id: "t_6",
    title: "User interview synthesis",
    description: "Cluster findings from 12 customer interviews into themes.",
    status: "done",
    priority: "low",
    projectId: "p_growth",
    assigneeIds: ["u_sara", "u_amelia"],
    labels: ["l_research"],
    dueDate: offset(-2),
    createdAt: offset(-14),
    attachments: 6,
    comments: [],
    checklist: [
      { id: "k1", text: "Transcribe", done: true },
      { id: "k2", text: "Affinity map", done: true },
    ],
  },
  {
    id: "t_7",
    title: "Fix dark mode contrast on charts",
    description: "Chart axis labels become illegible in dark mode on smaller breakpoints.",
    status: "todo",
    priority: "medium",
    projectId: "p_website",
    assigneeIds: ["u_kai"],
    labels: ["l_bug"],
    dueDate: offset(5),
    createdAt: offset(-1),
    attachments: 0,
    comments: [],
    checklist: [],
  },
  {
    id: "t_8",
    title: "Refresh docs landing page",
    description: "Update structure to mirror navigation hierarchy and add quickstart.",
    status: "in_progress",
    priority: "low",
    projectId: "p_website",
    assigneeIds: ["u_jordan"],
    labels: ["l_docs"],
    dueDate: offset(9),
    createdAt: offset(-5),
    attachments: 0,
    comments: [],
    checklist: [],
  },
  {
    id: "t_9",
    title: "Push notification permissions UX",
    description: "Soft-ask flow before the native iOS/Android permission prompt.",
    status: "review",
    priority: "high",
    projectId: "p_mobile",
    assigneeIds: ["u_mateo"],
    labels: ["l_eng", "l_design"],
    dueDate: offset(4),
    createdAt: offset(-8),
    attachments: 2,
    comments: [],
    checklist: [],
  },
  {
    id: "t_10",
    title: "Lifecycle email — day 0",
    description: "Welcome email with workspace setup checklist and shortcut tips.",
    status: "done",
    priority: "medium",
    projectId: "p_growth",
    assigneeIds: ["u_amelia"],
    labels: ["l_growth"],
    dueDate: offset(-1),
    createdAt: offset(-12),
    attachments: 1,
    comments: [],
    checklist: [],
  },
  {
    id: "t_11",
    title: "Audit color tokens",
    description: "Reduce semantic tokens by 30% and align with new brand palette.",
    status: "todo",
    priority: "low",
    projectId: "p_website",
    assigneeIds: ["u_priya"],
    labels: ["l_design"],
    dueDate: offset(12),
    createdAt: offset(-2),
    attachments: 0,
    comments: [],
    checklist: [],
  },
  {
    id: "t_12",
    title: "Outage post-mortem doc",
    description: "Write up the May 4 incident with timeline and follow-up actions.",
    status: "done",
    priority: "high",
    projectId: "p_platform",
    assigneeIds: ["u_noah", "u_mateo"],
    labels: ["l_docs"],
    dueDate: offset(-3),
    createdAt: offset(-9),
    attachments: 0,
    comments: [],
    checklist: [],
  },
];

export const seedActivity = [
  { id: "a1", actorId: "u_priya", action: "moved", target: "Mobile onboarding flow", to: "In Progress", at: offset(0) },
  { id: "a2", actorId: "u_kai", action: "commented on", target: "Implement workspace switcher", at: offset(0) },
  { id: "a3", actorId: "u_amelia", action: "completed", target: "Lifecycle email — day 0", at: offset(-1) },
  { id: "a4", actorId: "u_mateo", action: "created", target: "Push notification permissions UX", at: offset(-1) },
  { id: "a5", actorId: "u_jordan", action: "invited", target: "noah@taskflow.app", at: offset(-2) },
  { id: "a6", actorId: "u_sara", action: "uploaded 3 files to", target: "User interview synthesis", at: offset(-2) },
  { id: "a7", actorId: "u_noah", action: "closed", target: "Outage post-mortem doc", at: offset(-3) },
];

export const seedNotifications = [
  {
    id: "n1",
    category: "mention",
    title: "Priya mentioned you",
    body: "@you can you review the new pricing hero direction B by Friday?",
    actorId: "u_priya",
    at: offset(0),
    read: false,
    href: "/tasks/t_1",
  },
  {
    id: "n2",
    category: "due",
    title: "Due tomorrow",
    body: "Referral program landing test is due tomorrow.",
    at: offset(0),
    read: false,
    href: "/tasks/t_4",
  },
  {
    id: "n3",
    category: "assigned",
    title: "Assigned to you",
    body: "Mateo assigned you to “Push notification permissions UX”.",
    actorId: "u_mateo",
    at: offset(-1),
    read: false,
    href: "/tasks/t_9",
  },
  {
    id: "n4",
    category: "comment",
    title: "New comment",
    body: "Jordan: “Love direction B — let's push that further.”",
    actorId: "u_jordan",
    at: offset(-1),
    read: true,
    href: "/tasks/t_1",
  },
  {
    id: "n5",
    category: "workspace",
    title: "Plan upgraded",
    body: "Acme Studio upgraded to the Business plan.",
    at: offset(-3),
    read: true,
    href: "/settings/billing",
  },
];

// Recharts-friendly time series.
export const productivityWeekly = [
  { day: "Mon", completed: 8, created: 12, focus: 4.2 },
  { day: "Tue", completed: 11, created: 9, focus: 5.1 },
  { day: "Wed", completed: 14, created: 13, focus: 5.8 },
  { day: "Thu", completed: 9, created: 7, focus: 4.0 },
  { day: "Fri", completed: 16, created: 10, focus: 6.1 },
  { day: "Sat", completed: 4, created: 3, focus: 1.8 },
  { day: "Sun", completed: 2, created: 1, focus: 0.9 },
];

export const completionTrend = Array.from({ length: 30 }, (_, i) => {
  const base = 22 + Math.sin(i / 3) * 6 + (i / 30) * 8;
  return {
    day: `D${i + 1}`,
    completed: Math.max(2, Math.round(base + (i % 5 === 0 ? 4 : 0))),
  };
});

export const teamPerformance = [
  { name: "Priya", tasks: 38, focus: 26 },
  { name: "Mateo", tasks: 32, focus: 22 },
  { name: "Amelia", tasks: 29, focus: 19 },
  { name: "Kai", tasks: 25, focus: 21 },
  { name: "Noah", tasks: 24, focus: 18 },
  { name: "Sara", tasks: 18, focus: 12 },
];
