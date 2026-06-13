import type { Metadata } from "next";
import Link from "next/link";
import { PenSquare, Briefcase, CalendarDays, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { JobCard } from "@/components/cards/job-card";
import { getCurrentUser } from "@/lib/auth/session";
import { getFeaturedJobs, getUpcomingEvents, getPosts, getUserByHandle } from "@/lib/data";
import { eventDay, eventMonth } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = (await getCurrentUser())!;
  const jobs = getFeaturedJobs(2);
  const events = getUpcomingEvents(2);
  const highlights = getPosts().slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Welcome back, {user.name.split(" ")[0]}.
          </h1>
          <p className="mt-1 text-muted-foreground">Here&apos;s what&apos;s happening in your community today.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="accent">
            <Link href="/app/feed">
              <PenSquare className="size-4" /> Post
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Quick actions */}
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: PenSquare, label: "Share a post", href: "/app/feed" },
              { icon: Briefcase, label: "Find a job", href: "/app/jobs" },
              { icon: CalendarDays, label: "Browse events", href: "/app/coming-soon" },
            ].map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-secondary text-red">
                  <a.icon className="size-5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{a.label}</span>
                <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          {/* Recommended jobs */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-foreground">Recommended for you</h2>
              <Link href="/app/jobs" className="text-sm font-semibold text-red-deep hover:underline">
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
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-foreground">From the feed</h2>
              <Link href="/app/feed" className="text-sm font-semibold text-red-deep hover:underline">
                Open feed
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {highlights.map((p) => {
                const author = getUserByHandle(p.author);
                return (
                  <Card key={p.id} className="gap-0 p-5">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9">
                        <AvatarFallback className="text-xs">{author?.initials ?? "HR"}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">{author?.name}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {author?.headline} · {p.ago}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground/85">{p.body}</p>
                  </Card>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          {/* Completeness */}
          <Card className="gap-0 p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <TrendingUp className="size-4 text-red" /> Profile strength
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="font-display text-3xl font-semibold text-foreground">{user.completeness}%</span>
              <span className="text-xs text-muted-foreground">{user.completeness < 100 ? "Almost there" : "Complete"}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-red" style={{ width: `${user.completeness}%` }} />
            </div>
            {user.completeness < 100 && (
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <Link href="/app/onboarding">Complete your profile</Link>
              </Button>
            )}
          </Card>

          {/* Upcoming events */}
          <Card className="gap-0 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">Upcoming events</h2>
              <Link href="/app/coming-soon" className="text-xs font-semibold text-red-deep hover:underline">
                All
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {events.map((e) => (
                <Link key={e.slug} href={`/events/${e.slug}`} className="group flex items-center gap-3">
                  <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <span className="font-display text-base font-bold leading-none">{eventDay(e.date)}</span>
                    <span className="text-[10px] font-semibold">{eventMonth(e.date)}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground group-hover:text-red-deep">{e.title}</span>
                    <span className="block text-xs text-muted-foreground">{e.format} · {e.access}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Card>

          {/* Badges */}
          <Card className="gap-0 p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="size-4 text-red" /> Your badges
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {user.badges.map((b) => (
                <Badge key={b} variant="default">
                  {b}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
