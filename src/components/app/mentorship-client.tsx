"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Building2,
  Briefcase,
  Award,
  Video,
  CalendarClock,
  Calendar,
  Sparkles,
  Users,
  Star,
  GraduationCap,
  Send,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import { HR_DOMAINS } from "@/lib/data";
import type { Mentor, MentorshipStatus } from "@/lib/data/types";

export type SessionView = {
  id: string;
  mentorName: string;
  mentorInitials: string;
  mentorHandle: string;
  topic: string;
  date: string;
  time: string;
  status: MentorshipStatus;
};

type TabKey = "find" | "sessions" | "become";

const ALL = "all";

// Rotating collage fills keep the multi-color brutalist feel across mentor tiles.
const DOMAIN_FILL: Record<string, string> = {
  Recruitment: "bg-yellow text-ink",
  Payroll: "bg-teal text-white",
  "L&D": "bg-cobalt text-white",
  Compliance: "bg-red text-white",
  HRBP: "bg-yellow text-ink",
  Operations: "bg-teal text-white",
  Generalist: "bg-cobalt text-white",
};

// Status pill fills for the My Sessions tab.
const STATUS_FILL: Record<MentorshipStatus, string> = {
  Requested: "bg-yellow text-ink",
  Accepted: "bg-cobalt text-white",
  Scheduled: "bg-teal text-white",
  Completed: "bg-ink text-paper",
};

export function MentorshipClient({
  mentors,
  sessions: initialSessions,
  isMentor,
  currentName,
}: {
  mentors: Mentor[];
  sessions: SessionView[];
  isMentor: boolean;
  currentName: string;
}) {
  const { toast } = useToast();
  const [tab, setTab] = useState<TabKey>("find");
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<string>(ALL);
  const [openRequest, setOpenRequest] = useState<string | null>(null);
  const [requested, setRequested] = useState<Set<string>>(new Set());
  const [sessions, setSessions] = useState<SessionView[]>(initialSessions);
  const [applied, setApplied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mentors.filter((m) => {
      if (domain !== ALL && !m.domains.includes(domain as Mentor["domains"][number])) return false;
      if (q && !`${m.name} ${m.role} ${m.company} ${m.focus} ${m.domains.join(" ")}`.toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [mentors, query, domain]);

  function sendRequest(mentor: Mentor, topic: string) {
    setRequested((prev) => new Set(prev).add(mentor.name));
    setSessions((prev) => [
      {
        id: `new-${mentor.initials}-${prev.length}`,
        mentorName: mentor.name,
        mentorInitials: mentor.initials,
        mentorHandle: mentor.name.toLowerCase().replace(/\s+/g, "-"),
        topic: topic.trim() || mentor.focus,
        date: "To be scheduled",
        time: "—",
        status: "Requested",
      },
      ...prev,
    ]);
    setOpenRequest(null);
    toast("Request sent", "success");
  }

  function joinSession(s: SessionView) {
    toast(`Joining your session with ${s.mentorName}…`, "info");
  }

  function rescheduleSession(s: SessionView) {
    setSessions((prev) =>
      prev.map((x) => (x.id === s.id ? { ...x, status: "Requested", date: "Reschedule pending", time: "—" } : x)),
    );
    toast("Reschedule requested", "info");
  }

  function submitApplication() {
    setApplied(true);
    toast("Mentor application submitted", "success");
  }

  const tabs: { key: TabKey; label: string; count?: number }[] = [
    { key: "find", label: "Find a Mentor" },
    { key: "sessions", label: "My Sessions", count: sessions.length },
    { key: "become", label: isMentor ? "Mentor Dashboard" : "Become a Mentor" },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <AppPageHeader
        eyebrow="Grow"
        title="Mentorship"
        description="Get matched with senior HR leaders, track your sessions, and pay it forward by mentoring the next wave of the community."
      />

      {/* Brutalist tab chips */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Mentorship sections">
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={cn(
                "inline-flex items-center gap-2 border-[3px] border-ink px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all",
                active
                  ? "bg-ink text-paper shadow-none"
                  : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
              )}
            >
              {t.label}
              {typeof t.count === "number" && (
                <span
                  className={cn(
                    "grid min-w-5 place-items-center border-2 border-ink px-1 text-[10px] leading-4",
                    active ? "bg-yellow text-ink" : "bg-ink text-paper",
                  )}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {/* Find a Mentor */}
        {tab === "find" && (
          <section aria-label="Find a mentor">
            <div className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                  <Label htmlFor="mentor-search" className="sr-only">
                    Search mentors
                  </Label>
                  <Input
                    id="mentor-search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search mentors, companies, focus areas…"
                    className="h-11 rounded-none border-[3px] border-ink bg-paper pl-9 font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
                  />
                </div>
                <div>
                  <Label htmlFor="mentor-domain" className="sr-only">
                    Filter by domain
                  </Label>
                  <select
                    id="mentor-domain"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-44"
                  >
                    <option value={ALL}>All domains</option>
                    {HR_DOMAINS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "mentor" : "mentors"}
            </p>

            {filtered.length ? (
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {filtered.map((mentor) => (
                  <MentorTile
                    key={mentor.name}
                    mentor={mentor}
                    requested={requested.has(mentor.name)}
                    open={openRequest === mentor.name}
                    onToggle={() =>
                      setOpenRequest((cur) => (cur === mentor.name ? null : mentor.name))
                    }
                    onSubmit={(topic) => sendRequest(mentor, topic)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4">
                <EmptyState
                  icon={Search}
                  title="No mentors match"
                  description="Try a different domain or clear your search to see everyone."
                />
              </div>
            )}
          </section>
        )}

        {/* My Sessions */}
        {tab === "sessions" && (
          <section aria-label="Your mentorship sessions">
            {sessions.length ? (
              <div className="flex flex-col gap-4">
                {sessions.map((s) => (
                  <SessionRow
                    key={s.id}
                    session={s}
                    onJoin={() => joinSession(s)}
                    onReschedule={() => rescheduleSession(s)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CalendarClock}
                title="No sessions yet"
                description="Request mentorship from the Find a Mentor tab and your sessions will appear here."
                action={
                  <Button variant="secondary" size="sm" onClick={() => setTab("find")}>
                    Find a mentor
                  </Button>
                }
              />
            )}
          </section>
        )}

        {/* Become a Mentor / Mentor Dashboard */}
        {tab === "become" && (
          <section aria-label={isMentor ? "Mentor dashboard" : "Become a mentor"}>
            {isMentor ? (
              <MentorDashboard name={currentName} />
            ) : (
              <BecomeMentor applied={applied} onSubmit={submitApplication} />
            )}
          </section>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Mentor tile ------------------------------ */

function MentorTile({
  mentor,
  requested,
  open,
  onToggle,
  onSubmit,
}: {
  mentor: Mentor;
  requested: boolean;
  open: boolean;
  onToggle: () => void;
  onSubmit: (topic: string) => void;
}) {
  const [topic, setTopic] = useState("");
  const formId = `request-${mentor.initials}-${mentor.years}`;

  return (
    <article className="flex flex-col border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a]">
      <div className="flex items-start gap-3 border-b-[3px] border-ink p-4">
        <Avatar className="size-12 border-[3px] border-ink">
          <AvatarFallback className="rounded-none bg-yellow text-sm font-bold text-ink">
            {mentor.initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-black tracking-tight text-foreground">{mentor.name}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-[11px] text-muted-foreground">
            <Briefcase className="size-3 shrink-0" aria-hidden /> {mentor.role}
          </p>
          <p className="flex items-center gap-1.5 truncate font-mono text-[11px] text-muted-foreground">
            <Building2 className="size-3 shrink-0" aria-hidden /> {mentor.company}
          </p>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-1 border-2 border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink"
          title={`${mentor.years} years of experience`}
        >
          <Award className="size-3" aria-hidden /> {mentor.years}y
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm font-medium leading-relaxed text-foreground/90">{mentor.focus}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {mentor.domains.map((d) => (
            <span
              key={d}
              className={cn(
                "border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide",
                DOMAIN_FILL[d] ?? "bg-cream text-ink",
              )}
            >
              {d}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t-[3px] border-ink pt-4">
          {requested ? (
            <Button variant="secondary" size="sm" disabled className="w-full">
              <Send className="size-4" /> Request sent
            </Button>
          ) : open ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit(topic);
              }}
              className="flex flex-col gap-2.5"
            >
              <Label
                htmlFor={formId}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
              >
                What do you want help with?
              </Label>
              <Textarea
                id={formId}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={`e.g. ${mentor.focus.split(",")[0]}…`}
                className="min-h-20 resize-none rounded-none border-[3px] border-ink bg-paper px-3 py-2.5 text-sm font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
              />
              <div className="flex items-center gap-2">
                <Button type="submit" variant="accent" size="sm" className="flex-1">
                  <Send className="size-4" /> Send request
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={onToggle}
                  aria-label="Cancel request"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </form>
          ) : (
            <Button variant="accent" size="sm" onClick={onToggle} className="w-full">
              Request mentorship
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------ Session row ------------------------------ */

function SessionRow({
  session: s,
  onJoin,
  onReschedule,
}: {
  session: SessionView;
  onJoin: () => void;
  onReschedule: () => void;
}) {
  const isCompleted = s.status === "Completed";
  const canJoin = s.status === "Scheduled" || s.status === "Accepted";

  return (
    <article className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a] sm:p-5">
      <div className="flex items-start gap-3">
        <Avatar className="size-11 border-[3px] border-ink">
          <AvatarFallback className="rounded-none bg-teal text-xs font-bold text-white">
            {s.mentorInitials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-black tracking-tight text-foreground">{s.mentorName}</h3>
            <span
              className={cn(
                "border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide",
                STATUS_FILL[s.status],
              )}
            >
              {s.status}
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-foreground/90">{s.topic}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="size-3.5" aria-hidden /> {s.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="size-3.5" aria-hidden /> {s.time}
            </span>
          </p>
        </div>
      </div>

      {!isCompleted && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t-[3px] border-ink pt-4">
          {canJoin && (
            <Button variant="accent" size="sm" onClick={onJoin}>
              <Video className="size-4" /> Join session
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={onReschedule}>
            <CalendarClock className="size-4" /> Reschedule
          </Button>
        </div>
      )}
    </article>
  );
}

/* --------------------------- Become a mentor ---------------------------- */

function BecomeMentor({ applied, onSubmit }: { applied: boolean; onSubmit: () => void }) {
  const [domain, setDomain] = useState<string>(HR_DOMAINS[0]);
  const [years, setYears] = useState("");
  const [pitch, setPitch] = useState("");

  if (applied) {
    return (
      <EmptyState
        icon={Sparkles}
        title="Application received"
        description="Thanks for stepping up. Our community team reviews mentor applications weekly and will be in touch by email."
      />
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {/* CTA / value prop */}
      <div className="border-[3px] border-ink bg-cobalt p-5 text-white shadow-[5px_5px_0_#0a0a0a] lg:col-span-2">
        <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-yellow px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
          <Sparkles className="size-3" aria-hidden /> Pay it forward
        </span>
        <h3 className="mt-3 text-xl font-black uppercase leading-tight tracking-[-0.02em]">
          Mentor the next wave of HR
        </h3>
        <p className="mt-2 text-sm font-medium text-white/85">
          Share what you wish someone had told you. Set your own hours, pick your domains, and help HR
          professionals level up — one conversation at a time.
        </p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {[
            { icon: Users, text: "Get matched with mentees in your domain" },
            { icon: Star, text: "Earn a Mentor badge and community spotlight" },
            { icon: GraduationCap, text: "Flexible — as little as one session a month" },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-2 text-sm font-bold">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center border-2 border-ink bg-paper text-ink">
                <Icon className="size-3.5" aria-hidden />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      {/* Application form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] lg:col-span-3"
      >
        <h3 className="text-lg font-black uppercase tracking-tight text-foreground">Apply to mentor</h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          A few quick details — it takes under a minute.
        </p>

        <div className="mt-4 flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label
                htmlFor="mentor-app-domain"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
              >
                Primary domain
              </Label>
              <select
                id="mentor-app-domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {HR_DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label
                htmlFor="mentor-app-years"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
              >
                Years in HR
              </Label>
              <Input
                id="mentor-app-years"
                type="number"
                min={0}
                value={years}
                onChange={(e) => setYears(e.target.value)}
                placeholder="e.g. 8"
                required
                className="mt-1.5 h-11 rounded-none border-[3px] border-ink bg-paper font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="mentor-app-pitch"
              className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
            >
              How can you help mentees?
            </Label>
            <Textarea
              id="mentor-app-pitch"
              value={pitch}
              onChange={(e) => setPitch(e.target.value)}
              placeholder="Share the topics and transitions you can guide people through…"
              required
              className="mt-1.5 min-h-28 resize-none rounded-none border-[3px] border-ink bg-paper px-3 py-2.5 text-sm font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
            />
          </div>

          <Button type="submit" variant="accent" size="lg" disabled={!years.trim() || !pitch.trim()}>
            Submit application
          </Button>
        </div>
      </form>
    </div>
  );
}

/* --------------------------- Mentor dashboard --------------------------- */

function MentorDashboard({ name }: { name: string }) {
  const stats = [
    { label: "Pending requests", value: "3", fill: "bg-yellow text-ink", icon: Send },
    { label: "Upcoming sessions", value: "2", fill: "bg-teal text-white", icon: CalendarClock },
    { label: "Mentees helped", value: "14", fill: "bg-cobalt text-white", icon: Users },
    { label: "Avg. rating", value: "4.9", fill: "bg-red text-white", icon: Star },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-3 border-[3px] border-ink bg-cream p-5 shadow-[5px_5px_0_#0a0a0a]">
        <span
          className="grid size-12 shrink-0 place-items-center border-[3px] border-ink bg-yellow text-ink"
          style={{ transform: "rotate(-3deg)" }}
        >
          <GraduationCap className="size-6" aria-hidden />
        </span>
        <div>
          <span className="inline-block border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
            Mentor
          </span>
          <h3 className="mt-2 text-lg font-black tracking-tight text-foreground">
            Welcome back, {name.split(" ")[0]}
          </h3>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            Here&apos;s your mentoring at a glance. New requests land in your inbox.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, fill, icon: Icon }) => (
          <div
            key={label}
            className="border-[3px] border-ink bg-paper p-4 shadow-[5px_5px_0_#0a0a0a]"
          >
            <span className={cn("grid size-9 place-items-center border-2 border-ink", fill)}>
              <Icon className="size-4" aria-hidden />
            </span>
            <p className="mt-3 text-3xl font-black tracking-[-0.025em] text-foreground">{value}</p>
            <p className="mt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="border-[3px] border-dashed border-ink bg-paper p-5">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          Coming soon
        </p>
        <p className="mt-1.5 text-sm font-bold text-foreground">
          Mentee request queue, session scheduling and feedback summaries will live here.
        </p>
      </div>
    </div>
  );
}
