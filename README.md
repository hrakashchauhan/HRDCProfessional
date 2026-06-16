# HRDC Professional

> **Connecting HRs. Empowering Professionals.**
> A front-end product for India's HR community — jobs, events, mentorship and a peer feed, wrapped in a Neo-Brutalist × Maximalist-Collage interface.

HRDC Professional is the front end for a community platform built by HRs, for HRs. It ships three surfaces in one Next.js app: a **public marketing site**, an **authenticated member app**, and an **admin console**. The whole experience is browsable end-to-end on an **in-memory mock data layer** with a **dev role-switcher** for auth — no backend, signup, or password required to explore it.

The data and auth layers are intentionally seam-shaped, so a real backend can be dropped in behind the same function signatures without rewriting pages or components.

---

## Features

- **Public marketing site** — homepage, community, jobs, events, "Voice of HR" articles, mentorship, for-companies, about, contact, and legal policy pages.
- **Member app** (`/app`) — dashboard, social feed, jobs board, events, mentorship, resources, member spotlight, groups, messages, notifications, member profiles, onboarding, search, and settings.
- **Admin console** (`/admin`) — metrics, moderation queue, and user / job / content management (admin role only).
- **5-role RBAC** — `guest`, `member`, `mentor`, `company`, `admin`, with capability checks via a central `can(role, action)` helper.
- **Dev role-switcher** — sign in as any role from the demo panel, then hot-swap roles live from the in-app user menu without logging out.
- **Design Lab** — 15 self-contained homepage design directions at `/designs` (noindex) for visual exploration.
- **Custom design system** — Neo-Brutalist hard-shadow containers, press-in hover, eyebrow chips, and a maximalist collage palette built on Tailwind v4 tokens.
- **Optimistic, client-only interactions** — feed, messages, and forms give instant feedback via toasts; no persistence yet (it's a mock layer).

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | **Next.js 16** (App Router, React Server Components, `next/font`) |
| UI runtime | **React 19** |
| Styling | **Tailwind CSS v4** (CSS-first config, `tw-animate-css`) |
| Primitives | **Radix UI** (accordion, avatar, dialog, dropdown, label, separator, slot, tabs, tooltip) |
| Animation | **Framer Motion** |
| Icons | **lucide-react** |
| Utilities | `class-variance-authority`, `clsx`, `tailwind-merge` |
| Data | In-memory mock layer (`src/lib/data`) seeded from typed fixtures |
| Auth | Dev session cookie + role-switcher (`src/lib/auth`) |
| Tooling | TypeScript 5 (strict), ESLint 9 (`eslint-config-next`) |

> **Note:** This is Next.js **16**, where `params` and `searchParams` are async Promises that must be awaited. Conventions differ from older versions — see the guides in `node_modules/next/dist/docs/` when in doubt.

---

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Then open **http://localhost:3100** (the dev server is pinned to port 3100).

From the landing / login screen, use the **demo access** buttons to enter the app instantly as any role. No backend or environment variables are required to run the app.

---

## Scripts

| Script | Action |
| --- | --- |
| `npm run dev` | Start the dev server on **port 3100** |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | `tsc --noEmit` |

---

## Project structure

```
src/
├─ app/                      # Next.js App Router
│  ├─ layout.tsx             # Root layout: fonts, metadata
│  ├─ globals.css            # Tailwind v4 + brand tokens
│  ├─ (marketing)/           # Public site (jobs, events, voice, community, about, policies, …)
│  ├─ (auth)/                # login, signup, forgot/reset password, verify-email
│  ├─ (designs)/designs/     # Design Lab — 15 directions (noindex)
│  ├─ app/                   # Authenticated member app (dashboard, feed, jobs, groups, …)
│  └─ admin/                 # Admin console (moderation, users, jobs, content)
├─ components/
│  ├─ ui/                    # Design-system primitives (button, tabs, toast, …)
│  └─ marketing/  app/  cards/  brand/  auth/  designs/  admin/  seo/
├─ config/
│  └─ site.ts                # Single source of truth: brand, nav, stats, copy
└─ lib/
   ├─ data/                  # Mock data layer — selectors, types, and typed seed fixtures
   ├─ auth/                  # session.ts · actions.ts · roles.ts
   └─ format.ts  utils.ts
```

### How data flows

Pages are **async Server Components** that read through selectors in `@/lib/data` (e.g. `getAllJobs`, `getPosts`, `getCurrentUser`), then render a client child that owns local state and surfaces feedback via toasts. Because every page goes through selectors rather than touching seed arrays, that single indirection is the **swap seam** for a future backend.

Auth is mocked with a session cookie (`hrdc_session`) set by a server action; `getCurrentUser()` reads it, and the `/app` layout gates and redirects unauthenticated users to `/login`.

---

## Roles

`Role = "guest" | "member" | "mentor" | "company" | "admin"`

| Role | Label | Access |
| --- | --- | --- |
| `guest` | Guest | Public marketing browsing only |
| `member` | HR Professional | Post, apply to jobs, full community |
| `mentor` | Mentor / HR Leader | Member rights + mentor features |
| `company` | Company / Recruiter | Post jobs, view applicant pipeline |
| `admin` | Admin / Moderator | Moderate, verify, manage everything |

Capability checks and role metadata live in `src/lib/auth/roles.ts`.

---

## Notes & limitations

- **No backend.** All data comes from in-memory fixtures and resets on reload — there is no persistence, database, or real authentication yet.
- **Demo auth only.** The dev cookie and role-switcher are for exploration; they are not a security boundary.
- The data layer (`src/lib/data`) and auth layer (`src/lib/auth`) keep stable signatures so a real backend (e.g. a database + auth provider) can be wired in behind them without changing pages or components.
- Targets **WCAG 2.2 AA** with semantic landmarks, labelled inputs, visible focus, and keyboard operability across a 360 → 1440 px responsive range.

---

## Author

**Akash Kumar** — [@hrakashchauhan](https://github.com/hrakashchauhan)
