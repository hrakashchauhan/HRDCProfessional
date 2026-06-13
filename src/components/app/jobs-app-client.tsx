"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, BadgeCheck, MapPin, Bookmark, BookmarkCheck, Check, Briefcase, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { HR_DOMAINS } from "@/lib/data";
import type { Job, ApplicationStatus } from "@/lib/data/types";

type Applied = { slug: string; status: ApplicationStatus; when: string };

const statusVariant: Record<ApplicationStatus, "outline" | "default" | "teal" | "coral"> = {
  Applied: "outline",
  "Under review": "default",
  Shortlisted: "teal",
  "Not selected": "outline",
};

export function JobsAppClient({
  jobs,
  initialApplications,
}: {
  jobs: Job[];
  initialApplications: Applied[];
}) {
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [applied, setApplied] = useState<Applied[]>(initialApplications);
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");

  const appliedSlugs = useMemo(() => new Set(applied.map((a) => a.slug)), [applied]);
  const bySlug = useMemo(() => new Map(jobs.map((j) => [j.slug, j])), [jobs]);

  const browse = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (domain !== "all" && j.domain !== domain) return false;
      if (q && !`${j.title} ${j.company} ${j.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [jobs, query, domain]);

  function toggleSave(slug: string) {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });
  }
  function apply(slug: string) {
    if (appliedSlugs.has(slug)) return;
    setApplied((prev) => [{ slug, status: "Applied", when: "Just now" }, ...prev]);
  }

  const savedJobs = jobs.filter((j) => saved.has(j.slug));

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">Jobs</h1>

      <Tabs defaultValue="browse" className="mt-5">
        <TabsList>
          <TabsTrigger value="browse">Browse</TabsTrigger>
          <TabsTrigger value="saved">Saved ({savedJobs.length})</TabsTrigger>
          <TabsTrigger value="applications">Applications ({applied.length})</TabsTrigger>
        </TabsList>

        {/* Browse */}
        <TabsContent value="browse">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roles" className="h-10 pl-9" />
            </div>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="h-10 rounded-lg border border-input bg-card px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All domains</option>
              {HR_DOMAINS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="mt-5 flex flex-col gap-3">
            {browse.map((job) => (
              <JobRow
                key={job.slug}
                job={job}
                saved={saved.has(job.slug)}
                applied={appliedSlugs.has(job.slug)}
                onSave={() => toggleSave(job.slug)}
                onApply={() => apply(job.slug)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Saved */}
        <TabsContent value="saved">
          {savedJobs.length ? (
            <div className="flex flex-col gap-3">
              {savedJobs.map((job) => (
                <JobRow
                  key={job.slug}
                  job={job}
                  saved
                  applied={appliedSlugs.has(job.slug)}
                  onSave={() => toggleSave(job.slug)}
                  onApply={() => apply(job.slug)}
                />
              ))}
            </div>
          ) : (
            <EmptyState icon={Bookmark} title="No saved roles yet" body="Tap the bookmark on any role to save it for later." />
          )}
        </TabsContent>

        {/* Applications */}
        <TabsContent value="applications">
          {applied.length ? (
            <div className="flex flex-col gap-3">
              {applied.map((a) => {
                const job = bySlug.get(a.slug);
                if (!job) return null;
                return (
                  <Card key={a.slug} className="flex-row items-center gap-4 p-4">
                    <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-sm font-bold text-brand">
                      {job.companyInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link href={`/jobs/${job.slug}`} className="block truncate font-semibold text-foreground hover:underline">
                        {job.title}
                      </Link>
                      <p className="truncate text-sm text-muted-foreground">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant={statusVariant[a.status]}>{a.status}</Badge>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="size-3" /> {a.when}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <EmptyState icon={Briefcase} title="No applications yet" body="Apply to a role from the Browse tab to start tracking it here." />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function JobRow({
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
    <Card className="flex-row items-center gap-4 p-4">
      <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-50 font-bold text-brand">{job.companyInitials}</div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <Link href={`/jobs/${job.slug}`} className="truncate font-semibold text-foreground hover:underline">
            {job.title}
          </Link>
          {job.verified && <BadgeCheck className="size-4 shrink-0 text-red" aria-label="Verified" />}
        </div>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
          <span className="truncate">{job.company}</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" /> {job.location}
          </span>
          {job.salaryRange && <span>{job.salaryRange}</span>}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onSave} aria-label={saved ? "Unsave" : "Save"}>
          {saved ? <BookmarkCheck className="size-5 text-red" /> : <Bookmark className="size-5" />}
        </Button>
        <Button variant={applied ? "secondary" : "accent"} size="sm" onClick={onApply} disabled={applied}>
          {applied ? (
            <>
              <Check className="size-4" /> Applied
            </>
          ) : (
            "Apply"
          )}
        </Button>
      </div>
    </Card>
  );
}

function EmptyState({ icon: Icon, title, body }: { icon: typeof Bookmark; title: string; body: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
      <Icon className="size-8 text-muted-foreground" />
      <p className="font-display text-lg font-semibold text-foreground">{title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
