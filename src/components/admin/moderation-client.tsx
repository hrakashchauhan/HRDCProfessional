"use client";

import { useMemo, useState } from "react";
import { Check, X, Briefcase, Building2, MessageSquare, FileText, CalendarDays, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import type { ModerationItem, ModerationKind, ModerationStatus } from "@/lib/data/types";

const KIND_ICON: Record<ModerationKind, LucideIcon> = {
  job: Briefcase,
  company: Building2,
  post: MessageSquare,
  comment: FileText,
  event: CalendarDays,
};

const KIND_FILL: Record<ModerationKind, string> = {
  job: "bg-cobalt text-white",
  company: "bg-teal text-white",
  post: "bg-yellow text-ink",
  comment: "bg-cream text-ink",
  event: "bg-red text-white",
};

const STATUS_FILL: Record<ModerationStatus, string> = {
  Pending: "bg-yellow text-ink",
  Approved: "bg-teal text-white",
  Rejected: "bg-red text-white",
};

const FILTERS: ("All" | ModerationStatus)[] = ["All", "Pending", "Approved", "Rejected"];

export function ModerationClient({ items: initial }: { items: ModerationItem[] }) {
  const { toast } = useToast();
  const [items, setItems] = useState<ModerationItem[]>(initial);
  const [filter, setFilter] = useState<"All" | ModerationStatus>("All");

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.status === filter)),
    [items, filter],
  );
  const pendingCount = items.filter((i) => i.status === "Pending").length;

  function decide(id: string, status: ModerationStatus, title: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    toast(
      status === "Approved" ? `Approved “${title}”` : `Rejected “${title}”`,
      status === "Approved" ? "success" : "error",
    );
  }

  return (
    <>
      {/* Filter chips */}
      <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter moderation items by status">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`border-[3px] border-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
                active ? "bg-ink text-paper shadow-[3px_3px_0_#e40303]" : "bg-paper text-ink hover:bg-yellow"
              }`}
            >
              {f}
              {f === "Pending" && pendingCount > 0 ? ` · ${pendingCount}` : ""}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Check} title="Nothing here" description="No items match this filter. The queue is clear." />
      ) : (
        <ul className="flex flex-col gap-4">
          {visible.map((item) => {
            const Icon = KIND_ICON[item.kind];
            const resolved = item.status !== "Pending";
            return (
              <li
                key={item.id}
                className="flex flex-col gap-4 border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a] sm:flex-row sm:items-start"
              >
                <span className={`grid size-11 shrink-0 place-items-center border-[3px] border-ink ${KIND_FILL[item.kind]}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
                      {item.kind}
                    </span>
                    <span className={`border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${STATUS_FILL[item.status]}`}>
                      {item.status}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{item.ago} ago</span>
                  </div>
                  <h3 className="mt-2 text-base font-black tracking-[-0.01em] text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{item.detail}</p>
                  {item.reporter && (
                    <p className="mt-1.5 font-mono text-[11px] font-bold uppercase tracking-wide text-red">
                      Flagged by {item.reporter}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 gap-2 sm:flex-col">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => decide(item.id, "Approved", item.title)}
                    disabled={item.status === "Approved"}
                    aria-label={`Approve ${item.title}`}
                  >
                    <Check className="size-4" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="accent"
                    onClick={() => decide(item.id, "Rejected", item.title)}
                    disabled={item.status === "Rejected"}
                    aria-label={`Reject ${item.title}`}
                  >
                    <X className="size-4" /> Reject
                  </Button>
                </div>
                {resolved && <span className="sr-only">Resolved</span>}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
