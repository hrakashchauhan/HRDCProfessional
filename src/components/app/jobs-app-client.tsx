"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Bookmark,
  BookmarkCheck,
  Check,
  Briefcase,
  Clock,
  BadgeCheck,
  Wifi,
  PlusCircle,
  Building2,
  Users,
  Send,
  IndianRupee,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import { HR_DOMAINS, JOB_LEVELS } from "@/lib/data";
import type { Job, ApplicationStatus, HrDomain, JobLevel } from "@/lib/data/types";

type Applied = { slug: string; status: ApplicationStatus; when: string };

export type Applicant = {
  name: string;
  initials: string;
  headline: string;
  location: string;
  jobTitle: string;
  stage: "New" | "Reviewed" | "Shortlisted";
  when: string;
};

type TabKey = "browse" | "saved" | "applications" | "post";

// Brutalist multi-color fills for the status pills (collage feel).
const STATUS_FILL: Record<ApplicationStatus, string> = {
  Applied: "bg-cobalt text-white",
  "Under review": "bg-yellow text-ink",
  Shortlisted: "bg-teal text-white",
  "Not selected": "bg-paper text-ink",
};

const APPLICANT_STAGE_FILL: Record<Applicant["stage"], string> = {
  New: "bg-cobalt text-white",
  Reviewed: "bg-yellow text-ink",
  Shortlisted: "bg-teal text-white",
};

export function JobsAppClient({
  jobs,
  initialApplications,
  isCompany,
  companyName,
  applicants,
}: {
  jobs: Job[];
  initialApplications: Applied[];
  isCompany: boolean;
  companyName: string;
  applicants: Applicant[];
}) {
  const { toast } = useToast();
  const [tab, setTab] = useState<TabKey>(isCompany ? "post" : "browse");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [applied, setApplied] = useState<Applied[]>(initialApplications);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<"all" | HrDomain>("all");
  const [level, setLevel] = useState<"all" | JobLevel>("all");
  const [remoteOnly, setRemoteOnly] = useState(false);

  const appliedSlugs = useMemo(() => new Set(applied.map((a) => a.slug)), [applied]);
  const bySlug = useMemo(() => new Map(jobs.map((j) => [j.slug, j])), [jobs]);

  const browse = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (domain !== "all" && j.domain !== domain) return false;
      if (level !== "all" && j.level !== level) return false;
      if (remoteOnly && !j.remote) return false;
      if (q && !`${j.title} ${j.company} ${j.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [jobs, query, domain, level, remoteOnly]);

  const savedJobs = useMemo(() => jobs.filter((j) => saved.has(j.slug)), [jobs, saved]);

  function toggleSave(job: Job) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(job.slug)) {
        next.delete(job.slug);
        toast("Removed from saved", "info");
      } else {
        next.add(job.slug);
        toast(`Saved “${job.title}”`, "success");
      }
      return next;
    });
  }

  function apply(job: Job) {
    if (appliedSlugs.has(job.slug)) return;
    setApplied((prev) => [{ slug: job.slug, status: "Applied", when: "Just now" }, ...prev]);
    toast(`Applied to “${job.title}”`, "success");
  }

  const tabs: { key: TabKey; label: string; count?: number }[] = isCompany
    ? [
        { key: "post", label: "Post a job" },
        { key: "browse", label: "Browse", count: jobs.length },
      ]
    : [
        { key: "browse", label: "Browse" },
        { key: "saved", label: "Saved", count: savedJobs.length },
        { key: "applications", label: "Applications", count: applied.length },
      ];

  return (
    <div className="mx-auto max-w-4xl">
      <AppPageHeader
        eyebrow="Careers"
        title="Jobs"
        description={
          isCompany
            ? "Post verified HR roles and review your applicant pipeline."
            : "Find verified HR roles, save the ones you like, and track every application in one place."
        }
      />

      {/* Brutalist tab chips */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Jobs sections">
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
        {/* Browse */}
        {tab === "browse" && (
          <section aria-label="Browse jobs">
            <div className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                  <Label htmlFor="job-search" className="sr-only">
                    Search roles
                  </Label>
                  <Input
                    id="job-search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search roles, companies, skills…"
                    className="h-11 rounded-none border-[3px] border-ink bg-paper pl-9 font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 sm:flex-none">
                    <Label htmlFor="job-domain" className="sr-only">
                      Filter by domain
                    </Label>
                    <select
                      id="job-domain"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value as "all" | HrDomain)}
                      className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="all">All domains</option>
                      {HR_DOMAINS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex-1 sm:flex-none">
                    <Label htmlFor="job-level" className="sr-only">
                      Filter by level
                    </Label>
                    <select
                      id="job-level"
                      value={level}
                      onChange={(e) => setLevel(e.target.value as "all" | JobLevel)}
                      className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="all">All levels</option>
                      {JOB_LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setRemoteOnly((v) => !v)}
                aria-pressed={remoteOnly}
                className={cn(
                  "mt-3 inline-flex items-center gap-1.5 border-[3px] border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
                  remoteOnly ? "bg-teal text-white" : "bg-paper text-ink",
                )}
              >
                <Wifi className="size-3.5" /> Remote only
              </button>
            </div>

            <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {browse.length} {browse.length === 1 ? "role" : "roles"}
            </p>

            {browse.length ? (
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {browse.map((job) => (
                  <JobTile
                    key={job.slug}
                    job={job}
                    saved={saved.has(job.slug)}
                    applied={appliedSlugs.has(job.slug)}
                    onSave={() => toggleSave(job)}
                    onApply={() => apply(job)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4">
                <EmptyState
                  icon={Search}
                  title="No roles match"
                  description="Try clearing a filter or searching for a different keyword."
                />
              </div>
            )}
          </section>
        )}

        {/* Saved */}
        {tab === "saved" && (
          <section aria-label="Saved jobs">
            {savedJobs.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {savedJobs.map((job) => (
                  <JobTile
                    key={job.slug}
                    job={job}
                    saved
                    applied={appliedSlugs.has(job.slug)}
                    onSave={() => toggleSave(job)}
                    onApply={() => apply(job)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Bookmark}
                title="No saved roles yet"
                description="Tap the bookmark on any role to save it for later."
                action={
                  <Button variant="secondary" size="sm" onClick={() => setTab("browse")}>
                    Browse roles
                  </Button>
                }
              />
            )}
          </section>
        )}

        {/* Applications */}
        {tab === "applications" && (
          <section aria-label="Your applications">
            {applied.length ? (
              <ul className="flex flex-col gap-4">
                {applied.map((a) => {
                  const job = bySlug.get(a.slug);
                  if (!job) return null;
                  return (
                    <li
                      key={a.slug}
                      className="flex items-center gap-4 border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]"
                    >
                      <div className="grid size-11 shrink-0 place-items-center border-2 border-ink bg-yellow text-sm font-black text-ink">
                        {job.companyInitials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/jobs/${job.slug}`}
                          className="block truncate text-base font-black leading-tight text-foreground hover:underline"
                        >
                          {job.title}
                        </Link>
                        <p className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                          {job.company} · {job.location}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span
                          className={cn(
                            "inline-flex items-center border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide",
                            STATUS_FILL[a.status],
                          )}
                        >
                          {a.status}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          <Clock className="size-3" aria-hidden /> {a.when}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <EmptyState
                icon={Briefcase}
                title="No applications yet"
                description="Apply to a role from the Browse tab to start tracking it here."
                action={
                  <Button variant="secondary" size="sm" onClick={() => setTab("browse")}>
                    Browse roles
                  </Button>
                }
              />
            )}
          </section>
        )}

        {/* Company: Post a job + applicants */}
        {tab === "post" && isCompany && (
          <CompanyPanel companyName={companyName} applicants={applicants} />
        )}
      </div>
    </div>
  );
}

/* ------------------------------- Job tile -------------------------------- */

function JobTile({
  job,
  saved,
  applied,
  onSave,
  onApply,
}: {
  job: Job;
  saved: boolean;
  applied: boolean;
  onSave: () => void;
  onApply: () => void;
}) {
  return (
    <article className="flex flex-col border-[3px] border-ink bg-paper p-5 shadow-[5px_5px_0_#0a0a0a]">
      <div className="flex items-start gap-3">
        <div className="grid size-11 shrink-0 place-items-center border-2 border-ink bg-yellow text-sm font-black text-ink">
          {job.companyInitials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1.5 text-base font-black leading-tight text-foreground">
            <Link href={`/jobs/${job.slug}`} className="truncate hover:underline">
              {job.title}
            </Link>
            {job.verified && <BadgeCheck className="size-4 shrink-0 text-teal" aria-label="Verified" />}
          </h3>
          <p className="mt-0.5 truncate text-sm font-medium text-muted-foreground">{job.company}</p>
        </div>
        <button
          type="button"
          onClick={onSave}
          aria-pressed={saved}
          aria-label={saved ? `Unsave ${job.title}` : `Save ${job.title}`}
          className={cn(
            "grid size-9 shrink-0 place-items-center border-[3px] border-ink transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
            saved ? "bg-red text-white shadow-none" : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a]",
          )}
        >
          {saved ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3.5" aria-hidden /> {job.location}
          {job.remote && " · Remote"}
        </span>
        {job.salaryRange && (
          <span className="inline-flex items-center gap-0.5">
            <IndianRupee className="size-3.5" aria-hidden /> {job.salaryRange.replace("₹", "")}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="border-2 border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
          {job.domain}
        </span>
        <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
          {job.level}
        </span>
        <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
          {job.type}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t-[3px] border-ink pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          {job.postedAgo}
        </span>
        <Button
          variant={applied ? "secondary" : "accent"}
          size="sm"
          onClick={onApply}
          disabled={applied}
        >
          {applied ? (
            <>
              <Check className="size-4" /> Applied
            </>
          ) : (
            "Apply"
          )}
        </Button>
      </div>
    </article>
  );
}

/* ----------------------------- Company panel ----------------------------- */

function CompanyPanel({ companyName, applicants }: { companyName: string; applicants: Applicant[] }) {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [domain, setDomain] = useState<HrDomain>(HR_DOMAINS[0]);
  const [level, setLevel] = useState<JobLevel>(JOB_LEVELS[0]);
  const [description, setDescription] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    toast(`“${title.trim()}” submitted for review`, "success");
    setTitle("");
    setLocation("");
    setDescription("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Post a job form */}
      <section
        aria-label="Post a job"
        className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] lg:col-span-3"
      >
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center border-[3px] border-ink bg-cobalt text-white">
            <PlusCircle className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="text-lg font-black uppercase tracking-tight text-foreground">Post a job</h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              Posting as {companyName}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
          <div>
            <Label htmlFor="post-title" className="font-mono text-[11px] uppercase tracking-[0.12em]">
              Role title
            </Label>
            <Input
              id="post-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior HR Business Partner"
              className="mt-1.5 h-11 rounded-none border-[3px] border-ink bg-paper font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="post-location" className="font-mono text-[11px] uppercase tracking-[0.12em]">
                Location
              </Label>
              <Input
                id="post-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Mumbai · Remote"
                className="mt-1.5 h-11 rounded-none border-[3px] border-ink bg-paper font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
              />
            </div>
            <div>
              <Label htmlFor="post-domain" className="font-mono text-[11px] uppercase tracking-[0.12em]">
                Domain
              </Label>
              <select
                id="post-domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value as HrDomain)}
                className="mt-1.5 h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {HR_DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="post-level" className="font-mono text-[11px] uppercase tracking-[0.12em]">
              Level
            </Label>
            <select
              id="post-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as JobLevel)}
              className="mt-1.5 h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-1/2"
            >
              {JOB_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="post-desc" className="font-mono text-[11px] uppercase tracking-[0.12em]">
              Description
            </Label>
            <Textarea
              id="post-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will this person own? Who are they a fit for?"
              className="mt-1.5 min-h-28 resize-none rounded-none border-[3px] border-ink bg-paper px-3 py-2.5 text-[15px] font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
            />
          </div>

          <Button type="submit" variant="accent" disabled={!title.trim()} className="self-start">
            <Send className="size-4" /> Submit for review
          </Button>
        </form>
      </section>

      {/* Applicants pipeline */}
      <section
        aria-label="Applicants"
        className="border-[3px] border-ink bg-cream p-5 shadow-[5px_5px_0_#0a0a0a] lg:col-span-2"
      >
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center border-[3px] border-ink bg-teal text-white">
            <Users className="size-5" aria-hidden />
          </span>
          <h2 className="text-lg font-black uppercase tracking-tight text-foreground">Applicants</h2>
        </div>

        {applicants.length ? (
          <ul className="mt-5 flex flex-col gap-3">
            {applicants.map((a) => (
              <li
                key={a.name}
                className="flex items-start gap-3 border-[3px] border-ink bg-paper p-3 shadow-[3px_3px_0_#0a0a0a]"
              >
                <Avatar className="size-9 shrink-0 border-2 border-ink">
                  <AvatarFallback className="rounded-none bg-yellow text-[10px] font-bold text-ink">
                    {a.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black tracking-tight text-foreground">{a.name}</p>
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    {a.headline}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                    <Briefcase className="size-3" aria-hidden /> {a.jobTitle} · {a.when}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide",
                    APPLICANT_STAGE_FILL[a.stage],
                  )}
                >
                  {a.stage}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 flex flex-col items-center border-[3px] border-dashed border-ink bg-paper px-4 py-10 text-center">
            <Building2 className="size-7 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              No applicants yet
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
