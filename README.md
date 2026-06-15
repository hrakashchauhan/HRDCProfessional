# HRDC Professional

> **Connecting HRs. Empowering Professionals.**
> India's largest community built by HRs, for HRs — jobs, events, mentorship and a thriving peer community, wrapped in a Neo‑Brutalist × Maximalist‑Collage interface.

This repository contains the **front‑end product** for HRDC Professional: a public marketing site, an authenticated member app, and an admin console. It runs entirely on an **in‑memory mock data layer** with a **dev role‑switcher** for auth, so the full experience is browsable end‑to‑end without a backend. The data and auth seams are deliberately shaped so a real backend can be dropped in without touching pages or components (see [Production swap path](#production-swap-path)).

---

## Table of contents

- [Design system](#design-system)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Folder structure](#folder-structure)
- [Roles & dev auth](#roles--dev-auth)
- [Route map](#route-map)
- [Data layer](#data-layer)
- [Production swap path](#production-swap-path)
- [Scripts](#scripts)

---

## Design system

**Neo‑Brutalist × Maximalist Collage.** Loud, square‑ish, high‑contrast, and unapologetically physical — every container looks like a printed sticker with a hard drop shadow.

### Palette

Defined as CSS custom properties in `src/app/globals.css` and exposed as Tailwind utilities.

| Token | Hex | Usage |
| --- | --- | --- |
| `paper` | `#FDFCF7` | Page background |
| `ink` | `#0A0A0A` | Text, borders, shadows |
| `red` | `#E40303` | Primary accent / CTAs |
| `yellow` | `#FFE600` | Eyebrows, highlights |
| `teal` | `#17B3A3` | Collage fills |
| `cobalt` | `#2D5BFF` | Collage fills |
| `cream` | `#FFF4D3` | Soft surfaces / cards |

Semantic aliases (`background`, `foreground`, `muted-foreground`, `card`, `muted`, `border`) map onto these so components stay theme‑aware. Contrast pairings are verified for **WCAG 2.2 AA** (white on red ≈ 4.87:1, ink on cream ≈ 19.6:1, yellow on ink ≈ 14.8:1).

### Typography

- **Sans (default):** Space Grotesk — headings are `font-black tracking-[-0.025em]`, frequently uppercase.
- **Mono:** JetBrains Mono — eyebrows, labels, meta, timestamps.

Both are loaded via `next/font/google` in `src/app/layout.tsx` and wired to `--font-space-grotesk` / `--font-jetbrains-mono`.

### Signature treatments

- **Hard‑shadow containers:** `border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]`.
- **Press‑in hover** on interactive cards/buttons: `hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none`.
- **Eyebrow chip:** `inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink`.
- **Collage fills** across tiles (yellow / teal / red / cobalt), the occasional rotated "sticker" (`rotate(-3deg)`), and the `.mark-yellow` marker‑highlight class.
- **Tag chips:** `border-2 border-ink font-mono text-[10px] uppercase`.

### Reusable building blocks

Import these — never recreate them:

- **UI:** `@/components/ui/{button,container,accordion,badge,avatar,tabs,sheet,dropdown-menu,input,label,textarea,separator,skeleton,reveal,counter,toast}`
- **Marketing:** `@/components/marketing/{page-header,section-heading}`
- **App:** `@/components/app/{app-page-header,empty-state,app-shell}`
- **Cards:** `@/components/cards/{job-card,event-card,article-card}`
- **Brand:** `@/components/brand/social-icons` (lucide has no LinkedIn/YouTube/Facebook glyphs)
- **Icons:** `lucide-react`

> A live **Design Lab** of 15 self‑contained homepage directions lives at `/designs` (noindex) for visual exploration.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | **Next.js 16** (App Router, React Server Components, `next/font`) |
| UI runtime | **React 19** |
| Styling | **Tailwind CSS v4** (`@import "tailwindcss"`, CSS‑first config, `tw-animate-css`) |
| Primitives | Radix UI (accordion, avatar, dialog, dropdown, label, separator, slot, tabs, tooltip) |
| Animation | Framer Motion (`Reveal`, counters) |
| Utilities | `class-variance-authority`, `clsx`, `tailwind-merge` |
| Data | **In‑memory mock layer** (`src/lib/data`) seeded from typed fixtures |
| Auth | **Dev session cookie** + role‑switcher (`src/lib/auth`) |
| Lint / types | ESLint 9 (`eslint-config-next`), TypeScript 5 (strict) |

> **Note:** This is Next.js **16** — APIs and conventions differ from older versions. In particular, `params` and `searchParams` are **async Promises** and must be awaited. When in doubt, read the bundled guides in `node_modules/next/dist/docs/`.

---

## Getting started

```bash
npm install
npm run dev
```

Then open **http://localhost:3100**.

The dev server is pinned to **port 3100** (`next dev -p 3100`). From the landing/login screen, use the **demo access** buttons to enter the app instantly as any role — no signup, password, or backend required.

---

## Folder structure

```
src/
├─ app/                      # Next.js App Router
│  ├─ layout.tsx             # Root layout: fonts, metadata, <html>
│  ├─ globals.css            # Tailwind v4 + brand tokens (foundation — do not edit lightly)
│  ├─ (marketing)/           # Public site (header + footer chrome)
│  │  ├─ page.tsx            # Homepage
│  │  ├─ jobs/ events/ voice/ community/ about/ ...
│  │  └─ policies/[slug]/    # Legal pages
│  ├─ (auth)/                # login, signup, forgot/reset password, verify-email
│  ├─ (designs)/designs/     # Design Lab (15 directions, noindex)
│  ├─ app/                   # Authenticated member app (AppShell chrome)
│  │  ├─ layout.tsx          # Auth gate + ToastProvider + AppShell
│  │  ├─ page.tsx            # Dashboard
│  │  ├─ feed/ jobs/ events/ mentorship/ resources/ groups/ ...
│  │  ├─ profile/[handle]/   # Member profiles
│  │  └─ loading.tsx         # Brutalist skeletons (per-section)
│  └─ admin/                 # Admin console (admin role only)
│     └─ moderation/ users/ jobs/ content/
├─ components/
│  ├─ ui/                    # Design-system primitives
│  ├─ marketing/  app/  cards/  brand/  auth/  designs/
├─ config/
│  └─ site.ts                # Single source of truth: brand, nav, stats, copy
└─ lib/
   ├─ data/                  # Mock data layer (the swap seam)
   │  ├─ index.ts            # Selectors (getAllJobs, getPosts, …)
   │  ├─ types.ts            # Domain types
   │  └─ seed/               # Typed fixtures (jobs, events, users, posts, …)
   ├─ auth/                  # session.ts · actions.ts · roles.ts
   ├─ format.ts  utils.ts
```

**Foundation files** — shared and intentionally stable: `globals.css`, root `layout.tsx`, `app-shell.tsx`, the homepage sections, the card components, `button`, `toast`, `app-page-header`, `empty-state`, and the entire data layer. Treat changes here as cross‑cutting.

### Interaction pattern (mock)

Pages are **async Server Components** that fetch through `@/lib/data` selectors and `getCurrentUser()`, then render a `"use client"` child that owns local `useState` and surfaces feedback via `useToast()`. State is **optimistic, client‑only** — there is no persistence. The canonical example is `src/components/app/feed-client.tsx`.

---

## Roles & dev auth

Auth is mocked with a signed‑shape session cookie (`hrdc_session`, value `userId|role`) set by a server action. `getCurrentUser()` reads it; inside `/app` it is guaranteed non‑null (the layout gates and redirects to `/login`).

### The 5 RBAC roles

`Role = "guest" | "member" | "mentor" | "company" | "admin"` (`src/lib/data/types.ts`).

| Role | Label | Capabilities | Landing |
| --- | --- | --- | --- |
| `guest` | Guest | Public marketing browsing only | `/` |
| `member` | HR Professional | Post, apply to jobs, full community | `/app` |
| `mentor` | Mentor / HR Leader | Member rights + mentor features | `/app` |
| `company` | Company / Recruiter | Post jobs, view applicant pipeline | `/app` |
| `admin` | Admin / Moderator | Moderate, verify, manage everything | `/admin` |

Capability checks go through `can(role, action)` and role metadata through `roleMeta` — both in `src/lib/auth/roles.ts`.

### Dev role‑switcher

- **Sign in:** the **demo access** panel (`src/components/auth/dev-sign-in.tsx`) drops you into the app as any role via the `signInAs(userId)` server action.
- **Switch live:** the user menu in `AppShell` (`src/components/app/app-shell.tsx`) has a **"Switch demo role"** section to hot‑swap roles without logging out, plus **Sign out** (`signOut`).

Both actions live in `src/lib/auth/actions.ts`. Swapping these for real Google/LinkedIn/email auth leaves `getCurrentUser()`'s shape unchanged.

---

## Route map

### Marketing — `(marketing)` group (public)

`/` · `/community` · `/jobs` · `/jobs/[slug]` · `/events` · `/events/[slug]` · `/voice` · `/voice/[slug]` · `/mentorship` · `/for-companies` · `/about` · `/contact` · `/policies/[slug]`

### Auth — `(auth)` group

`/login` · `/signup` · `/forgot-password` · `/reset-password` · `/verify-email`

### App — `/app` (authenticated)

`/app` (dashboard) · `/app/feed` · `/app/jobs` · `/app/events` · `/app/mentorship` · `/app/resources` · `/app/spotlight` · `/app/groups` · `/app/groups/[id]` · `/app/messages` · `/app/notifications` · `/app/profile/[handle]` · `/app/onboarding` · `/app/search` · `/app/settings`
`/app/coming-soon` now redirects to `/app` (every section it once gated is built).

### Admin — `/admin` (admin role only)

`/admin` (metrics) · `/admin/moderation` · `/admin/users` · `/admin/jobs` · `/admin/content`

### Design Lab — `(designs)` group

`/designs` · `/designs/[slug]` — 15 explorational homepage directions, `noindex`.

> **Loading states:** brutalist shimmer skeletons (`loading.tsx`) ship for `/app`, `/app/jobs`, `/app/feed`, `/app/events`, and the public `/jobs` and `/events` pages, using `@/components/ui/skeleton`.

---

## Data layer

All reads flow through **selectors** in `src/lib/data/index.ts`, which today return typed fixtures from `src/lib/data/seed/*`. A non‑exhaustive list:

```
getAllJobs · getJobBySlug · getFeaturedJobs        getAllEvents · getEventBySlug · getUpcomingEvents
getAllArticles · getArticleBySlug · getLatestArticles   getPosts · getApplications · getGroups
getUsers · getUserByHandle · getUserById            getResources · getResourceCategories
getNotifications · getConversations · getMentors    getSpotlightMembers · getMentorshipSessions
getModerationQueue · getAdminMetrics · getSignupTrend  getPillars · getFaqs · getTestimonials · getPolicy
```

Pages never touch the seed arrays directly — they import selectors. That single indirection is the **swap seam**.

---

## Production swap path

The mock layer is structured so a real backend lands behind the same selector and auth signatures. Nothing in `app/` or `components/` should need to change.

### 1. Data — `DATA_DRIVER` repository switch (`src/lib/data`)

`src/lib/data/index.ts` is the seam. Promote each selector to a repository method behind a `DATA_DRIVER` env switch:

```
DATA_DRIVER = "memory" | "supabase"
```

- **`memory`** — today's in‑memory fixtures (great for tests, demos, Storybook).
- **`supabase`** — **Supabase Postgres** queries (RLS‑guarded) for the real platform.

Because callers only know `getAllJobs()` / `getPosts()` / etc., switching drivers is invisible to the UI. Selectors that are synchronous today already have `await`‑friendly call sites in the async Server Components, so making them async is a mechanical change.

### 2. Auth — Supabase Auth (`src/lib/auth`)

Replace the dev cookie in `session.ts` / `actions.ts` with **Supabase Auth** (Google / LinkedIn / email‑magic‑link). Keep `getCurrentUser(): Promise<AppUser | null>` and `signInAs` / `signOut` signatures so `AppShell`, the `/app` gate, and the role‑switcher keep working. RBAC stays in `roles.ts`; `can()` maps cleanly onto Postgres **Row‑Level Security** policies.

### 3. Storage & Realtime — Supabase

- **Storage** for avatars, resource files, and event assets (the `Resource` fixtures already model file metadata).
- **Realtime** subscriptions for the feed, notifications, and direct messages — the optimistic client state in `feed-client.tsx` / messages becomes the local echo of a realtime channel.

### 4. Email — Resend

Transactional email (verify, password reset, application/event confirmations, digests) via **Resend**, triggered from server actions / route handlers.

### 5. Premium & payments — Razorpay

Gate premium events/masterclasses and any paid membership tiers behind **Razorpay** checkout + webhooks; persist entitlements in Postgres and check them in `can()` / selector queries.

### 6. Search — Postgres FTS or Meilisearch

The `/app/search` page reads a query param today. Back it with **Postgres full‑text search** for a zero‑extra‑service start, or **Meilisearch** for typo‑tolerant, faceted search across jobs, events, members, and articles.

---

## Scripts

| Script | Action |
| --- | --- |
| `npm run dev` | Start the dev server on **port 3100** |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

---

## Accessibility

Targeting **WCAG 2.2 AA**: semantic landmarks, alt text, `aria-label`s on icon buttons, visible focus rings, labelled inputs, full keyboard operability, and a mobile‑first responsive range of **360 → 1440 px**.
