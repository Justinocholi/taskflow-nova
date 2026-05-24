# TaskFlow

> The modern home for your team's most important work.

TaskFlow is a production-quality SaaS frontend that demonstrates senior-level React engineering and product design — from a beautifully animated marketing site, through a polished auth experience, into a deep, keyboard-driven application with dashboards, drag-and-drop boards, real-time inbox, team collaboration and a refined settings surface.

It ships with a complete design system, dark/light theming, command palette, keyboard shortcuts, charts, calendar and a responsive layout that holds up from a 360 px phone to a 4K display.

---

## Highlights

- **Marketing landing** with hero, feature grid, product showcase, pricing, testimonials and CTA
- **Authentication** (sign in, sign up, forgot password) with persisted sessions, "remember me", protected routes, password visibility toggle and SSO placeholders
- **Dashboard** with productivity charts (Recharts), activity timeline, upcoming deadlines, team performance and recent projects
- **Tasks** with three switchable views (Kanban / List / Grid), drag-and-drop using `@dnd-kit`, multi-faceted filtering and a rich task modal (checklists, comments, labels, assignees, due dates)
- **Projects** with progress tracking, member avatars, star/favorite and per-project detail
- **Calendar** with month grid, day picker and per-day task popover
- **Team** workspace with member roles, invite flow modal and top contributor leaderboard
- **Notifications inbox** with category tabs (mentions / due / assigned / comments / workspace), read state, mark all read and bulk dismiss
- **Settings** for profile, preferences (theme picker), notifications, security (password + 2FA), integrations and a danger zone
- **Command palette** (⌘K) with fuzzy navigation across pages, tasks, projects and people
- **Keyboard shortcuts** (`⌘K`, `/`, `N`, `⇧T`)
- **Theme system** with dark / light / system, persisted to `localStorage` with smooth transitions
- **Workspace switcher**, mobile drawer navigation, sticky topbar with notification dropdown and account menu
- **Polish**: skeleton loaders, empty states, toast notifications, glassmorphism, gradients, focus rings, motion via Framer Motion

---

## Tech stack

| Layer            | Choice                                              |
|------------------|-----------------------------------------------------|
| Framework        | React 18 + Create React App                         |
| Routing          | React Router v6 (lazy routes, suspense fallbacks)   |
| Styling          | Tailwind CSS 3 + custom design tokens               |
| State            | Zustand (with `persist` middleware)                 |
| Motion           | Framer Motion                                       |
| Drag & drop      | `@dnd-kit/core` + `@dnd-kit/sortable`               |
| Charts           | Recharts                                            |
| Icons            | Lucide React                                        |
| Date utilities   | date-fns                                            |
| Toasts           | react-hot-toast                                     |

> The preferred Next.js / TypeScript / shadcn stack was considered, but to avoid a full rewrite of the existing CRA project, this implementation upgrades the architecture in place. All patterns are framework-portable — the components, stores and feature modules port cleanly to Next.js `app/` directories.

---

## Project structure

```
src/
├── App.js                       # Routes
├── index.js                     # React + Router bootstrap
├── index.css                    # Tailwind + design-system base
│
├── components/                  # Reusable presentational components
│   ├── ui/                      # Primitives: Button, Card, Input, Modal, …
│   ├── common/                  # Logo, ThemeToggle, CommandPalette, …
│   └── layout/                  # Sidebar, Topbar
│
├── features/                    # Feature-scoped composition
│   ├── dashboard/               # StatCards, charts, feeds, …
│   └── tasks/                   # TaskCard, KanbanBoard, ListView, Modal, Filters
│
├── layouts/                     # AppLayout (protected) + AuthLayout
│
├── pages/                       # Route screens
│   ├── auth/                    # Login, Signup, ForgotPassword
│   ├── Landing.jsx
│   ├── Dashboard.jsx
│   ├── Tasks.jsx
│   ├── Projects.jsx
│   ├── Calendar.jsx
│   ├── Team.jsx
│   ├── Notifications.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
│
├── store/                       # Zustand stores
│   ├── useAuthStore.js
│   ├── useUiStore.js
│   ├── useTaskStore.js
│   └── useNotificationStore.js
│
├── hooks/                       # Reusable hooks (shortcuts, …)
├── lib/                         # cn(), date/format utils
└── data/seed.js                 # Demo data used on first load
```

---

## Getting started

```bash
# 1. Install
npm install

# 2. (optional) configure environment
cp .env.example .env.local

# 3. Start the dev server
npm start
# → http://localhost:3000

# 4. Build for production
npm run build
# → static assets in /build
```

### Demo credentials

The auth screens are pre-filled with a demo account:

```
email:    jordan@taskflow.app
password: demo1234
```

Any non-empty email/password will work — the auth store is a mock that persists to `localStorage`.

---

## Keyboard shortcuts

| Key             | Action                    |
|-----------------|---------------------------|
| `⌘K` / `Ctrl+K` | Open command palette      |
| `/`             | Open command palette      |
| `N`             | Create new task           |
| `⇧T`            | Toggle dark / light theme |
| `↑ ↓ ↵`         | Navigate command palette  |
| `Esc`           | Close modal / palette     |

---

## Backend

This app ships with a fully mocked, persistent backend powered by Zustand + `localStorage` so the experience is real — tasks you create, comments you leave, and theme changes survive reloads.

To attach a real API:

1. Set `REACT_APP_API_BASE_URL` in `.env.local`.
2. Replace the mutation helpers in `src/store/*.js` with `fetch` / `axios` calls.
3. Add JWT handling in `useAuthStore.js` — the shape is already in place.

The store boundaries (`createTask`, `updateTask`, `moveTask`, `addComment`, `markRead`, …) are intentionally narrow so wiring a Node/Express, Next.js API or Supabase backend behind them is straightforward.

---

## Deployment

The project is configured to deploy unchanged on:

- **Vercel** — push to a Git repo and import. `vercel.json` includes SPA rewrites.
- **Netlify** — `netlify.toml` is included with the standard SPA redirect.
- **Render / Cloudflare Pages / any static host** — serve `/build` with a catch-all rewrite to `index.html`.

Build command: `npm run build` · Output directory: `build`.

---

## Roadmap

- Realtime sync via WebSockets / Liveblocks
- Public roadmap & embeds
- Native mobile via React Native
- AI summaries for long task threads
- Time tracking + reporting exports

---

## License

MIT — use it, fork it, learn from it.
