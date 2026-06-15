"use client";

import { useMemo, useState } from "react";
import { Search, Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/cards/job-card";
import { HR_DOMAINS, JOB_LEVELS } from "@/lib/data";
import type { Job } from "@/lib/data/types";

const pillBase =
  "border-2 border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all";
const pill = (active: boolean) =>
  `${pillBase} ${
    active
      ? "bg-ink text-paper"
      : "bg-paper text-ink hover:bg-yellow"
  }`;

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

  const hasFilters = domain !== "all" || level !== "all" || remoteOnly || query.trim() !== "";

  const clearFilters = () => {
    setQuery("");
    setDomain("all");
    setLevel("all");
    setRemoteOnly(false);
  };

  return (
    <div>
      {/* Filter bar */}
      <div className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a] sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company or skill"
            className="h-11 rounded-sm border-[3px] border-ink pl-9 shadow-none"
            aria-label="Search jobs"
          />
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Domain
          </legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={pill(domain === "all")} onClick={() => setDomain("all")} aria-pressed={domain === "all"}>
              All domains
            </button>
            {HR_DOMAINS.map((d) => (
              <button key={d} type="button" className={pill(domain === d)} onClick={() => setDomain(d)} aria-pressed={domain === d}>
                {d}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Level
          </legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={pill(level === "all")} onClick={() => setLevel("all")} aria-pressed={level === "all"}>
              All levels
            </button>
            {JOB_LEVELS.map((l) => (
              <button key={l} type="button" className={pill(level === l)} onClick={() => setLevel(l)} aria-pressed={level === l}>
                {l}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Location
          </legend>
          <button
            type="button"
            className={pill(remoteOnly)}
            onClick={() => setRemoteOnly((v) => !v)}
            aria-pressed={remoteOnly}
          >
            Remote only
          </button>
        </fieldset>
      </div>

      {/* Results meta */}
      <div className="mt-6 flex items-center justify-between gap-3 border-b-[3px] border-ink pb-3">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
          <span className="text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "role" : "roles"}
        </p>
        {hasFilters && (
          <Button variant="outline" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <JobCard key={job.slug} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-3 border-[3px] border-dashed border-ink bg-cream py-16 text-center">
          <Briefcase className="size-8 text-ink" aria-hidden />
          <p className="text-lg font-black uppercase tracking-[-0.01em] text-foreground">No roles match those filters</p>
          <p className="max-w-sm text-sm font-medium text-muted-foreground">
            Try widening your search — new verified roles are added every day.
          </p>
          {hasFilters && (
            <Button variant="secondary" size="sm" onClick={clearFilters} className="mt-1">
              Clear filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
