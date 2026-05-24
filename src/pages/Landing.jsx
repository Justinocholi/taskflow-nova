import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Workflow,
  Bell,
  Users,
  Zap,
  LineChart,
  KanbanSquare,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Logo } from "../components/common/Logo";
import { ThemeToggle } from "../components/common/ThemeToggle";
import Button from "../components/ui/Button";
import { useUiStore } from "../store/useUiStore";

export default function Landing() {
  const initTheme = useUiStore((s) => s.initTheme);
  useEffect(() => initTheme(), [initTheme]);

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-950">
      <Header />
      <Hero />
      <LogoCloud />
      <FeatureGrid />
      <ProductShowcase />
      <StatsBand />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/70 dark:bg-ink-950/70 border-b border-ink-200/60 dark:border-ink-800/60">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center gap-6">
        <Link to="/"><Logo /></Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-ink-600 dark:text-ink-300">
          <a href="#features" className="hover:text-ink-900 dark:hover:text-white">Features</a>
          <a href="#showcase" className="hover:text-ink-900 dark:hover:text-white">Product</a>
          <a href="#pricing" className="hover:text-ink-900 dark:hover:text-white">Pricing</a>
          <a href="#customers" className="hover:text-ink-900 dark:hover:text-white">Customers</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm">Get started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [background-size:42px_42px] opacity-60 [mask-image:radial-gradient(60%_60%_at_50%_30%,#000,transparent)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-900/70 backdrop-blur px-3 py-1 text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand-500" />
          <span>New: AI summaries, focus mode & calendar v2 — out now</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] max-w-3xl mx-auto"
        >
          Plan, track and ship great work — beautifully.
          <span className="block mt-2 bg-gradient-to-r from-brand-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
            TaskFlow is your team's command center.
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mt-5 text-lg text-ink-600 dark:text-ink-300 max-w-2xl mx-auto"
        >
          One workspace for roadmaps, sprints, daily tasks and team rituals — wrapped in an interface so clean it feels effortless.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link to="/signup">
            <Button size="lg" variant="gradient">
              Start free <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline">
              Live demo
            </Button>
          </Link>
        </motion.div>
        <div className="mt-3 text-xs text-ink-500">No credit card required • Free forever for small teams</div>

        <HeroPreview />
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.6 }}
      className="relative mt-14 mx-auto max-w-5xl"
    >
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-brand-500/30 via-violet-500/30 to-pink-500/30 blur-xl" />
      <div className="relative rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-ink-200/70 dark:border-ink-800/70 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <div className="ml-3 text-xs text-ink-500">app.taskflow.com/dashboard</div>
        </div>
        <div className="grid grid-cols-12 gap-4 p-5 bg-gradient-to-br from-ink-50 to-white dark:from-ink-950 dark:to-ink-900">
          <div className="col-span-3 hidden md:flex flex-col gap-2">
            {["Dashboard", "Tasks", "Projects", "Calendar", "Team"].map((label, i) => (
              <div
                key={label}
                className={`rounded-lg px-3 py-2 text-xs ${i === 0 ? "bg-brand-500/10 text-brand-500" : "text-ink-500"}`}
              >
                {label}
              </div>
            ))}
          </div>
          <div className="col-span-12 md:col-span-9 grid grid-cols-3 gap-3">
            {["To Do", "In Progress", "Done"].map((col, ci) => (
              <div key={col} className="rounded-xl border border-ink-200 dark:border-ink-800 p-3 bg-white/70 dark:bg-ink-900/70 min-h-[180px]">
                <div className="text-xs font-semibold text-ink-500 mb-2">{col}</div>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-ink-200/70 dark:border-ink-800/70 p-3 mb-2 bg-white dark:bg-ink-900 shadow-soft"
                  >
                    <div className="h-2 w-3/4 rounded-full bg-ink-200 dark:bg-ink-800" />
                    <div className="h-2 mt-2 w-1/2 rounded-full bg-ink-200 dark:bg-ink-800" />
                    <div className="mt-2 flex justify-between items-center">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${ci === 0 ? "bg-rose-500/10 text-rose-500" : ci === 1 ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"}`}>
                        {ci === 0 ? "High" : ci === 1 ? "Med" : "Low"}
                      </span>
                      <div className="flex -space-x-1">
                        {[1, 2].map((a) => (
                          <span key={a} className="h-4 w-4 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 ring-2 ring-white dark:ring-ink-900" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function LogoCloud() {
  const names = ["Acme", "Globex", "Initech", "Umbrella", "Stark", "Hooli", "Soylent"];
  return (
    <section className="py-12 border-y border-ink-200/60 dark:border-ink-800/60">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <div className="text-xs uppercase tracking-wider text-ink-500 font-semibold">
          Trusted by teams at the world's most ambitious companies
        </div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4 items-center justify-items-center opacity-80">
          {names.map((n) => (
            <div key={n} className="text-lg font-bold tracking-tight text-ink-400 dark:text-ink-500">
              {n}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: KanbanSquare, title: "Kanban, list & grid", desc: "Switch views instantly. Same data, the perspective that fits the moment." },
  { icon: Workflow, title: "Smart automations", desc: "Move tasks, assign teammates, send updates — without lifting a finger." },
  { icon: LineChart, title: "Powerful analytics", desc: "Beautiful, real-time dashboards your whole team can rely on." },
  { icon: Bell, title: "Realtime inbox", desc: "Everything that matters in one place. Nothing that doesn't." },
  { icon: Users, title: "Built for teams", desc: "Workspaces, roles and permissions tuned for fast-moving teams." },
  { icon: ShieldCheck, title: "Enterprise security", desc: "SAML SSO, audit logs, SOC 2 — security built in from day one." },
];

function FeatureGrid() {
  return (
    <section id="features" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-500">
            Features
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Everything you need. Nothing you don't.
          </h2>
          <p className="mt-3 text-ink-600 dark:text-ink-300">
            Hand-crafted primitives that compose into the workflow your team actually wants.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-2xl border border-ink-200/70 dark:border-ink-800/70 p-6 bg-white dark:bg-ink-900 hover:shadow-card transition-shadow"
            >
              <div className="h-10 w-10 rounded-xl bg-brand-500/10 text-brand-500 grid place-items-center mb-4 group-hover:scale-105 transition-transform">
                <f.icon className="h-5 w-5" />
              </div>
              <div className="font-semibold text-ink-900 dark:text-ink-100">{f.title}</div>
              <p className="text-sm text-ink-500 mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  const items = [
    { icon: Layers, title: "Roadmaps that breathe", desc: "Stack projects, milestones and deps in a timeline that scales from sprints to years." },
    { icon: Zap, title: "Keyboard-first", desc: "Press ⌘K to do anything. Every action one keystroke away." },
    { icon: Users, title: "Realtime presence", desc: "See who's looking at what — cursors, comments and edits live as they happen." },
  ];
  return (
    <section id="showcase" className="py-20 bg-ink-100/40 dark:bg-ink-900/40 border-y border-ink-200/60 dark:border-ink-800/60">
      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-500">Product</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            A canvas as ambitious as your team.
          </h2>
          <p className="mt-3 text-ink-600 dark:text-ink-300">
            Designed with the rigor of a design system and the warmth of a product you actually love opening.
          </p>
          <div className="mt-8 space-y-5">
            {items.map((it) => (
              <div key={it.title} className="flex gap-4">
                <div className="h-10 w-10 rounded-xl bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800/70 grid place-items-center shrink-0">
                  <it.icon className="h-5 w-5 text-brand-500" />
                </div>
                <div>
                  <div className="font-semibold">{it.title}</div>
                  <p className="text-sm text-ink-500 mt-1">{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-brand-500/20 to-pink-500/20 blur-2xl" />
          <div className="relative rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-5 shadow-card">
            <div className="text-xs text-ink-500">This week</div>
            <div className="mt-1 text-2xl font-bold">+38 tasks shipped</div>
            <div className="text-xs text-emerald-500 font-medium">↑ 22% vs last week</div>
            <div className="mt-5 grid grid-cols-7 gap-1.5 items-end h-32">
              {[8, 11, 14, 9, 16, 4, 2].map((v, i) => (
                <div
                  key={i}
                  className="rounded-md bg-gradient-to-t from-brand-500/60 to-violet-500"
                  style={{ height: `${(v / 16) * 100}%` }}
                />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-7 text-[10px] text-ink-500 text-center">
              {"M T W T F S S".split(" ").map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  const stats = [
    { value: "12k+", label: "Teams" },
    { value: "4.9★", label: "G2 rating" },
    { value: "99.99%", label: "Uptime" },
    { value: "<30ms", label: "P95 latency" },
  ];
  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-ink-200 dark:border-ink-800 p-6 bg-white dark:bg-ink-900 text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">
              {s.value}
            </div>
            <div className="mt-1 text-xs text-ink-500 font-medium uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "Our roadmap reviews used to take an hour. With TaskFlow we cover twice the ground in twenty minutes.",
      author: "Priya Shah", title: "Head of Product, Lumen",
    },
    {
      quote: "It's the first project tool where I don't dread Monday. The keyboard shortcuts alone are worth the switch.",
      author: "Mateo Garcia", title: "Eng Lead, Acme",
    },
    {
      quote: "Visually it's gorgeous, but the depth is what kept us. Workspaces, roles, automations — all just work.",
      author: "Amelia Chen", title: "PMM, Globex",
    },
  ];
  return (
    <section id="customers" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-500">Loved by builders</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Don't take our word for it.
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div key={t.author} className="rounded-2xl border border-ink-200/70 dark:border-ink-800/70 p-6 bg-white dark:bg-ink-900">
              <div className="flex gap-0.5 text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="text-sm text-ink-700 dark:text-ink-200 leading-relaxed">“{t.quote}”</p>
              <div className="mt-4 text-xs">
                <div className="font-semibold">{t.author}</div>
                <div className="text-ink-500">{t.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      desc: "For individuals and weekend builders.",
      features: ["Up to 10 members", "Unlimited tasks", "Kanban + list views", "Mobile app"],
      cta: "Start free", highlight: false,
    },
    {
      name: "Pro",
      price: "$8",
      desc: "Per user / month, billed yearly.",
      features: ["Everything in Free", "Automations", "Roadmaps & timelines", "Advanced analytics", "Priority support"],
      cta: "Start Pro trial", highlight: true,
    },
    {
      name: "Business",
      price: "$16",
      desc: "Per user / month, billed yearly.",
      features: ["Everything in Pro", "SAML SSO", "Audit log", "Custom roles", "Dedicated CSM"],
      cta: "Talk to sales", highlight: false,
    },
  ];
  return (
    <section id="pricing" className="py-20 bg-ink-100/40 dark:bg-ink-900/40 border-y border-ink-200/60 dark:border-ink-800/60">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-500">Pricing</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Simple, predictable pricing.</h2>
          <p className="mt-3 text-ink-600 dark:text-ink-300">
            Start free. Upgrade when your team grows. Cancel anytime.
          </p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl p-6 border bg-white dark:bg-ink-900 ${t.highlight ? "border-brand-500 shadow-glow" : "border-ink-200/70 dark:border-ink-800/70"}`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-brand-500 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-1">
                  Most popular
                </div>
              )}
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">{t.price}</span>
                {t.name !== "Free" && <span className="text-ink-500 text-sm">/ user / mo</span>}
              </div>
              <p className="mt-1 text-sm text-ink-500">{t.desc}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="block mt-6">
                <Button variant={t.highlight ? "primary" : "outline"} size="md" className="w-full">
                  {t.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-5">
        <div className="relative overflow-hidden rounded-3xl border border-ink-200 dark:border-ink-800 bg-gradient-to-br from-brand-600 via-violet-600 to-pink-500 p-10 sm:p-14 text-white">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-pink-500/30 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-2xl">
              Ready to give your team the workspace they deserve?
            </h2>
            <p className="mt-3 max-w-xl text-white/80">
              Sign up in seconds. No credit card. Invite your team, import your tasks, and ship something great this week.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg" className="bg-white !text-brand-700 hover:!bg-white/90">
                  Get started free <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="!border-white/40 !text-white hover:!bg-white/10">
                  See live demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink-200/70 dark:border-ink-800/70 py-12">
      <div className="mx-auto max-w-6xl px-5 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <Logo />
        <div className="text-sm text-ink-500 flex flex-wrap gap-x-6 gap-y-2">
          <a href="#features" className="hover:text-ink-900 dark:hover:text-ink-100">Features</a>
          <a href="#pricing" className="hover:text-ink-900 dark:hover:text-ink-100">Pricing</a>
          <Link to="/" className="hover:text-ink-900 dark:hover:text-ink-100">Changelog</Link>
          <Link to="/" className="hover:text-ink-900 dark:hover:text-ink-100">Privacy</Link>
          <Link to="/" className="hover:text-ink-900 dark:hover:text-ink-100">Terms</Link>
        </div>
        <div className="text-xs text-ink-500">© {new Date().getFullYear()} TaskFlow. Made with care.</div>
      </div>
    </footer>
  );
}
