"use client";

import { useMemo, useState } from "react";
import { CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/cards/event-card";
import type { EventItem } from "@/lib/data/types";

const pill = (active: boolean) =>
  `border-2 border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all ${
    active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-yellow"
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
      <div className="flex flex-col gap-5 border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a] sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <fieldset>
          <legend className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Format
          </legend>
          <div className="flex flex-wrap gap-2">
            {(["all", "Online", "Offline"] as const).map((f) => (
              <button key={f} type="button" className={pill(format === f)} onClick={() => setFormat(f)} aria-pressed={format === f}>
                {f === "all" ? "All formats" : f}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Access
          </legend>
          <div className="flex flex-wrap gap-2">
            {(["all", "Free", "Premium"] as const).map((a) => (
              <button key={a} type="button" className={pill(access === a)} onClick={() => setAccess(a)} aria-pressed={access === a}>
                {a === "all" ? "All access" : a}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-b-[3px] border-ink pb-3">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
          <span className="text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "event" : "events"}
        </p>
        {(format !== "all" || access !== "all") && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFormat("all");
              setAccess("all");
            }}
          >
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-3 border-[3px] border-dashed border-ink bg-cream py-16 text-center">
          <CalendarX className="size-8 text-ink" aria-hidden />
          <p className="text-lg font-black uppercase tracking-[-0.01em] text-foreground">Nothing matches those filters</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setFormat("all");
              setAccess("all");
            }}
            className="mt-1"
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
