"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/cards/job-card";
import { HR_DOMAINS, JOB_LEVELS } from "@/lib/data";
import type { Job } from "@/lib/data/types";

const selectCls =
  "h-10 rounded-lg border border-input bg-card px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function JobsExplorer({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [level, setLevel] = useState("all");
  const [remoteOnly, setRemoteOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (domain !== "all" && j.domain !== domain) return false;
      if (level !== "all" && j.level !== level) return false;
      if (remoteOnly && !j.remote) return false;
      if (q && !`${j.title} ${j.company} ${j.location} ${j.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [jobs, query, domain, level, remoteOnly]);

  return (
    <div>
      {/* Filter bar */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role, company or skill"
              className="h-10 pl-9"
              aria-label="Search jobs"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="hidden size-4 text-muted-foreground sm:block" />
            <select className={selectCls} value={domain} onChange={(e) => setDomain(e.target.value)} aria-label="Filter by domain">
              <option value="all">All domains</option>
              {HR_DOMAINS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <select className={selectCls} value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Filter by level">
              <option value="all">All levels</option>
              {JOB_LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-input bg-card px-3 py-2 text-sm shadow-sm">
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => setRemoteOnly(e.target.checked)}
                className="size-4 accent-[var(--red)]"
              />
              Remote
            </label>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "role" : "roles"}
        </p>
        {(domain !== "all" || level !== "all" || remoteOnly || query) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery("");
              setDomain("all");
              setLevel("all");
              setRemoteOnly(false);
            }}
          >
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <JobCard key={job.slug} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
          <Briefcase className="size-8 text-muted-foreground" />
          <p className="font-display text-lg font-semibold text-foreground">No roles match those filters</p>
          <p className="max-w-sm text-sm text-muted-foreground">Try widening your search — new verified roles are added every day.</p>
        </div>
      )}
    </div>
  );
}
