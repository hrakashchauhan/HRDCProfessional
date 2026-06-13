"use client";

import { useMemo, useState } from "react";
import { CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/cards/event-card";
import type { EventItem } from "@/lib/data/types";

const pill = (active: boolean) =>
  `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
    active ? "bg-ink text-ivory" : "border border-ink/15 text-muted-foreground hover:bg-ink/[0.05]"
  }`;

export function EventsExplorer({ events }: { events: EventItem[] }) {
  const [format, setFormat] = useState<"all" | "Online" | "Offline">("all");
  const [access, setAccess] = useState<"all" | "Free" | "Premium">("all");

  const filtered = useMemo(
    () =>
      events.filter((e) => {
        if (format !== "all" && e.format !== format) return false;
        if (access !== "all" && e.access !== access) return false;
        return true;
      }),
    [events, format, access],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "Online", "Offline"] as const).map((f) => (
            <button key={f} className={pill(format === f)} onClick={() => setFormat(f)}>
              {f === "all" ? "All formats" : f}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "Free", "Premium"] as const).map((a) => (
            <button key={a} className={pill(access === a)} onClick={() => setAccess(a)}>
              {a === "all" ? "All access" : a}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
          <CalendarX className="size-8 text-muted-foreground" />
          <p className="font-display text-lg font-semibold text-foreground">Nothing matches those filters</p>
          <Button variant="ghost" size="sm" onClick={() => { setFormat("all"); setAccess("all"); }}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
