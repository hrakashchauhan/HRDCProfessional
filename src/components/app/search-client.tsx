"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Briefcase,
  CalendarDays,
  Mic,
  Users,
  UsersRound,
  Library,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";

export type SearchHit = { id: string; title: string; meta: string; href: string };
export type SearchResults = {
  jobs: SearchHit[];
  events: SearchHit[];
  articles: SearchHit[];
  people: SearchHit[];
  groups: SearchHit[];
  resources: SearchHit[];
};

type GroupKey = keyof SearchResults;

// Each result group gets its own collage fill + icon to keep the brutalist feel.
const GROUP_META: Record<GroupKey, { label: string; icon: LucideIcon; band: string }> = {
  jobs: { label: "Jobs", icon: Briefcase, band: "bg-teal text-white" },
  events: { label: "Events", icon: CalendarDays, band: "bg-cobalt text-white" },
  articles: { label: "Voice of HR", icon: Mic, band: "bg-red text-white" },
  people: { label: "People", icon: Users, band: "bg-yellow text-ink" },
  groups: { label: "Groups", icon: UsersRound, band: "bg-cream text-ink" },
  resources: { label: "Resources", icon: Library, band: "bg-teal text-white" },
};

const GROUP_ORDER: GroupKey[] = ["jobs", "events", "articles", "people", "groups", "resources"];

export function SearchClient({ query, results }: { query: string; results: SearchResults }) {
  const router = useRouter();
  const [value, setValue] = useState(query);

  const total = GROUP_ORDER.reduce((sum, k) => sum + results[k].length, 0);
  const populated = GROUP_ORDER.filter((k) => results[k].length > 0);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next = value.trim();
    router.push(next ? `/app/search?q=${encodeURIComponent(next)}` : "/app/search");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <AppPageHeader
        eyebrow="Search"
        title="Find anything"
        description="Search across jobs, events, Voice of HR, people, groups and resources in one place."
      />

      {/* Search bar */}
      <form
        onSubmit={submit}
        role="search"
        aria-label="Global search"
        className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <label htmlFor="global-search" className="sr-only">
              Search the platform
            </label>
            <input
              id="global-search"
              type="search"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Search jobs, people, events, resources…"
              autoFocus
              className="h-11 w-full border-[3px] border-ink bg-paper pl-9 pr-3 text-sm font-medium text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button type="submit" variant="accent" size="default" className="sm:w-auto">
            <Search className="size-4" aria-hidden /> Search
          </Button>
        </div>
      </form>

      {/* Results */}
      {!query ? (
        <div className="mt-6">
          <EmptyState
            icon={Search}
            title="Start typing to search"
            description="Enter a keyword above to search across every corner of the community."
          />
        </div>
      ) : total === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Search}
            title={`No matches for “${query}”`}
            description="Try a different keyword, or check your spelling."
          />
        </div>
      ) : (
        <>
          <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
            {total} {total === 1 ? "result" : "results"} for{" "}
            <span className="text-ink">“{query}”</span>
          </p>

          <div className="mt-4 flex flex-col gap-6">
            {populated.map((key) => (
              <ResultGroup key={key} groupKey={key} hits={results[key]} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ResultGroup({ groupKey, hits }: { groupKey: GroupKey; hits: SearchHit[] }) {
  const meta = GROUP_META[groupKey];
  const Icon = meta.icon;

  return (
    <section aria-label={meta.label} className="border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a]">
      <div className={cn("flex items-center justify-between border-b-[3px] border-ink p-3", meta.band)}>
        <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
          <Icon className="size-3.5" aria-hidden /> {meta.label}
        </span>
        <span className="grid size-7 place-items-center border-2 border-ink bg-paper font-mono text-xs font-black text-ink">
          {hits.length}
        </span>
      </div>

      <ul className="divide-y-[3px] divide-ink">
        {hits.map((hit) => (
          <li key={hit.id}>
            <Link
              href={hit.href}
              className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-cream"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-black tracking-tight text-foreground group-hover:text-red">
                  {hit.title}
                </p>
                <p className="truncate font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  {hit.meta}
                </p>
              </div>
              <ArrowRight
                className="size-4 shrink-0 text-ink transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
