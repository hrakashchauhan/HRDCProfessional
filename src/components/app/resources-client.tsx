"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Bookmark,
  Download,
  Lock,
  FileText,
  BookOpen,
  Wrench,
  ListChecks,
  Library,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import type { Resource, ResourceType } from "@/lib/data/seed/resources";

const TYPES: ResourceType[] = ["Template", "Guide", "Tool", "Checklist"];

// Per-type icon + collage fill keep the multi-color brutalist feel across the grid.
const TYPE_META: Record<ResourceType, { icon: LucideIcon; chip: string; band: string }> = {
  Template: { icon: FileText, chip: "bg-yellow text-ink", band: "bg-yellow" },
  Guide: { icon: BookOpen, chip: "bg-cobalt text-white", band: "bg-cobalt" },
  Tool: { icon: Wrench, chip: "bg-teal text-white", band: "bg-teal" },
  Checklist: { icon: ListChecks, chip: "bg-red text-white", band: "bg-red" },
};

export function ResourcesClient({
  resources,
  categories,
}: {
  resources: Resource[];
  categories: string[];
}) {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [type, setType] = useState<"all" | ResourceType>("all");
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      if (type !== "all" && r.type !== type) return false;
      if (q && !`${r.title} ${r.description} ${r.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [resources, query, category, type]);

  function toggleSave(r: Resource) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(r.id)) next.delete(r.id);
      else next.add(r.id);
      return next;
    });
    toast(
      saved.has(r.id) ? `Removed “${r.title}” from saved` : `Saved “${r.title}”`,
      saved.has(r.id) ? "info" : "success",
    );
  }

  function download(r: Resource) {
    toast(`Download started — “${r.title}”`, "success");
  }

  return (
    <div className="mx-auto max-w-5xl">
      <AppPageHeader
        eyebrow="Toolkit"
        title="Resource Library"
        description="Templates, guides, tools and checklists built by the HR network. Filter, save your favourites and download in a tap."
      />

      {/* Search + category */}
      <div className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Label htmlFor="resource-search" className="sr-only">
              Search resources
            </Label>
            <Input
              id="resource-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates, guides, tools…"
              className="h-11 rounded-none border-[3px] border-ink bg-paper pl-9 font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
            />
          </div>
          <div className="sm:w-56">
            <Label htmlFor="resource-category" className="sr-only">
              Filter by category
            </Label>
            <select
              id="resource-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Type chips */}
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by resource type">
          <TypeChip label="All" active={type === "all"} onClick={() => setType("all")} />
          {TYPES.map((t) => (
            <TypeChip
              key={t}
              label={t}
              icon={TYPE_META[t].icon}
              active={type === t}
              onClick={() => setType(t)}
            />
          ))}
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
        {visible.length} {visible.length === 1 ? "resource" : "resources"}
      </p>

      {visible.length ? (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r) => (
            <ResourceCard
              key={r.id}
              resource={r}
              saved={saved.has(r.id)}
              onToggleSave={() => toggleSave(r)}
              onDownload={() => download(r)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <EmptyState
            icon={Library}
            title="No resources match"
            description="Try clearing a filter or searching for a different keyword."
          />
        </div>
      )}
    </div>
  );
}

/* ------------------------------- Type chip ------------------------------- */

function TypeChip({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon?: LucideIcon;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 border-[3px] border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all",
        active
          ? "bg-ink text-paper shadow-none"
          : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
      )}
    >
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {label}
    </button>
  );
}

/* ----------------------------- Resource card ----------------------------- */

function ResourceCard({
  resource: r,
  saved,
  onToggleSave,
  onDownload,
}: {
  resource: Resource;
  saved: boolean;
  onToggleSave: () => void;
  onDownload: () => void;
}) {
  const meta = TYPE_META[r.type];
  const Icon = meta.icon;

  return (
    <article className="flex flex-col border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a]">
      {/* Colored band header */}
      <div className={cn("flex items-center justify-between border-b-[3px] border-ink p-3", meta.band)}>
        <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
          <Icon className="size-3.5" aria-hidden /> {r.type}
        </span>
        <button
          type="button"
          onClick={onToggleSave}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${r.title} from saved` : `Save ${r.title}`}
          className={cn(
            "grid size-8 place-items-center border-2 border-ink transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
            saved
              ? "bg-ink text-paper shadow-none"
              : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a]",
          )}
        >
          <Bookmark className={cn("size-4", saved && "fill-current")} aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="inline-block w-fit border-2 border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink">
          {r.category}
        </span>
        <h3 className="mt-3 text-base font-black leading-snug tracking-[-0.01em] text-foreground">
          {r.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-muted-foreground">
          {r.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2 border-t-[3px] border-ink pt-4">
          {r.premium ? (
            <>
              <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-yellow px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                <Lock className="size-3" aria-hidden /> Premium
              </span>
              <Button variant="outline" size="sm" disabled>
                <Lock className="size-4" aria-hidden /> Upgrade to unlock
              </Button>
            </>
          ) : (
            <>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-teal">
                Free
              </span>
              <Button variant="accent" size="sm" onClick={onDownload}>
                <Download className="size-4" aria-hidden /> Download
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
