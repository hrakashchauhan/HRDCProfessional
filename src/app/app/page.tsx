import type { Metadata } from "next";
import Link from "next/link";
import {
  PenSquare,
  Briefcase,
  CalendarDays,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Compass,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/cards/job-card";
import { getCurrentUser } from "@/lib/auth/session";
import {
  getFeaturedJobs,
  getUpcomingEvents,
  getPosts,
  getUserByHandle,
  getMentorshipSessions,
} from "@/lib/data";
import { eventDay, eventMonth } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

const quickActions = [
  { icon: PenSquare, label: "Share a post", href: "/app/feed", fill: "bg-yellow" },
  { icon: Briefcase, label: "Find a job", href: "/app/jobs", fill: "bg-teal" },
  { icon: CalendarDays, label: "Browse events", href: "/app/events", fill: "bg-cobalt" },
  { icon: Compass, label: "Find a mentor", href: "/app/mentorship", fill: "bg-red" },
];

export default async function DashboardPage() {
  const user = (await getCurrentUser())!;
  const jobs = getFeaturedJobs(2);
  const events = getUpcomingEvents(2);
  const highlights = getPosts().slice(0, 2);
  const session =
    getMentorshipSessions().find((s) => s.status === "Scheduled") ?? getMentorshipSessions()[0];
  const sessionMentor = session ? getUserByHandle(session.mentorHandle) : undefined;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink pb-6">
        <div>
          <span className="inline-block border-[3px] border-ink bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            Dashboard
          </span>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-[-0.025em] text-foreground sm:text-4xl">
            Welcome back, {user.name.split(" ")[0]}.
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm font-medium text-muted-foreground">
            Here&apos;s what&apos;s happening in your community today.
          </p>
        </div>
        <Button asChild variant="accent" size="lg">
          <Link href="/app/feed">
            <PenSquare className="size-4" /> Share a post
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-8 lg:col-span-2">
          {/* Quick actions */}
          <div className="grid gap-3 sm:grid-cols-2">
            {quickActions.map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className={`group flex items-center gap-3 border-[3px] border-ink ${a.fill} p-4 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none`}
              >
                <span className="grid size-10 shrink-0 place-items-center border-2 border-ink bg-paper text-ink">
                  <a.icon className="size-5" />
                </span>
                <span className="text-sm font-black uppercase tracking-wide text-ink">{a.label}</span>
                <ArrowRight className="ml-auto size-4 text-ink transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          {/* Recommended jobs */}
          <section>
            <div className="flex items-end justify-between border-b-[3px] border-ink pb-2">
              <h2 className="text-xl font-black uppercase tracking-[-0.025em] text-foreground">
                Recommended for you
              </h2>
              <Link
                href="/app/jobs"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-red hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {jobs.map((job) => (
                <JobCard key={job.slug} job={job} />
              ))}
            </div>
          </section>

          {/* Feed highlights */}
          <section>
            <div className="flex items-end justify-between border-b-[3px] border-ink pb-2">
              <h2 className="text-xl font-black uppercase tracking-[-0.025em] text-foreground">From the feed</h2>
              <Link
                href="/app/feed"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-red hover:underline"
              >
                Open feed
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-4">
              {highlights.map((p) => {
                const author = getUserByHandle(p.author);
                return (
                  <Link
                    key={p.id}
                    href="/app/feed"
                    className="group block border-[3px] border-ink bg-paper p-5 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center border-2 border-ink bg-cream text-xs font-black text-ink">
                        {author?.initials ?? "HR"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-black text-foreground">{author?.name}</p>
                        <p className="truncate font-mono text-[11px] text-muted-foreground">
                          {author?.headline} · {p.ago}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm font-medium leading-relaxed text-foreground/85">{p.body}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          {/* Profile completeness meter */}
          <div className="border-[3px] border-ink bg-cream p-6 shadow-[5px_5px_0_#0a0a0a]">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
              <TrendingUp className="size-4 text-red" /> Profile strength
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="text-4xl font-black tracking-[-0.025em] text-foreground">{user.completeness}%</span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                {user.completeness < 100 ? "Almost there" : "Complete"}
              </span>
            </div>
            <div className="mt-3 h-4 overflow-hidden border-[3px] border-ink bg-paper">
              <div className="h-full bg-red" style={{ width: `${user.completeness}%` }} />
            </div>
            {user.completeness < 100 && (
              <Button asChild variant="default" size="sm" className="mt-4 w-full">
                <Link href="/app/onboarding">Complete your profile</Link>
              </Button>
            )}
          </div>

          {/* Mentorship session teaser */}
          {session && (
            <div className="border-[3px] border-ink bg-cobalt p-6 text-white shadow-[5px_5px_0_#0a0a0a]">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                <Compass className="size-4" /> Next mentorship
              </div>
              <p className="mt-3 text-base font-black leading-tight">{session.topic}</p>
              <div className="mt-3 flex items-center gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center border-2 border-ink bg-yellow text-xs font-black text-ink">
                  {sessionMentor?.initials ?? "HR"}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{sessionMentor?.name ?? "Your mentor"}</p>
                  <p className="truncate font-mono text-[11px] text-white/80">{sessionMentor?.headline}</p>
                </div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
                <Clock className="size-3.5" />
                {new Date(`${session.date}T00:00:00`).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}{" "}
                · {session.time}
              </div>
              <Button asChild variant="secondary" size="sm" className="mt-4 w-full">
                <Link href="/app/mentorship">View mentorship</Link>
              </Button>
            </div>
          )}

          {/* Upcoming events */}
          <div className="border-[3px] border-ink bg-paper p-6 shadow-[5px_5px_0_#0a0a0a]">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">Upcoming events</h2>
              <Link
                href="/app/events"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-red hover:underline"
              >
                All
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {events.map((e) => (
                <Link key={e.slug} href={`/events/${e.slug}`} className="group flex items-center gap-3">
                  <span className="flex size-12 shrink-0 flex-col items-center justify-center border-2 border-ink bg-teal text-white">
                    <span className="text-base font-black leading-none">{eventDay(e.date)}</span>
                    <span className="font-mono text-[10px] font-bold">{eventMonth(e.date)}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-foreground group-hover:text-red">
                      {e.title}
                    </span>
                    <span className="block font-mono text-[11px] text-muted-foreground">
                      {e.format} · {e.access}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="border-[3px] border-ink bg-yellow p-6 shadow-[5px_5px_0_#0a0a0a]">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
              <Sparkles className="size-4 text-red" /> Your badges
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {user.badges.map((b) => (
                <span
                  key={b}
                  className="border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
