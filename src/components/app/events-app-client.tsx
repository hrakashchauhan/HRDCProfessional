"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Globe,
  Clock,
  Check,
  CalendarDays,
  PlayCircle,
  User,
  Mic,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import { eventDay, eventMonth } from "@/lib/format";
import type { EventItem, EventFormat, EventAccess } from "@/lib/data/types";

type TabKey = "browse" | "mine";

// Today, fixed by the seed/demo clock — used to flag events that have passed.
const TODAY = "2026-06-15";

// Rotating collage fills keep the multi-color brutalist feel across category chips.
const CATEGORY_FILL: Record<string, string> = {
  Leadership: "bg-cobalt text-white",
  Meetup: "bg-yellow text-ink",
  Compliance: "bg-red text-white",
  Career: "bg-teal text-white",
  Technology: "bg-cobalt text-white",
};

function isPast(date: string) {
  return date < TODAY;
}

export function EventsAppClient({
  events,
  registeredSlugs,
}: {
  events: EventItem[];
  registeredSlugs: string[];
}) {
  const { toast } = useToast();
  const [tab, setTab] = useState<TabKey>("browse");
  const [registered, setRegistered] = useState<Set<string>>(new Set(registeredSlugs));
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState<"all" | EventFormat>("all");
  const [access, setAccess] = useState<"all" | EventAccess>("all");
  const [category, setCategory] = useState<string>("all");

  const categories = useMemo(
    () => Array.from(new Set(events.map((e) => e.category))).sort(),
    [events],
  );

  const browse = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (format !== "all" && e.format !== format) return false;
      if (access !== "all" && e.access !== access) return false;
      if (category !== "all" && e.category !== category) return false;
      if (
        q &&
        !`${e.title} ${e.speaker} ${e.category} ${e.city ?? ""}`.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [events, query, format, access, category]);

  const myEvents = useMemo(
    () => events.filter((e) => registered.has(e.slug)),
    [events, registered],
  );

  function register(event: EventItem) {
    if (registered.has(event.slug)) return;
    setRegistered((prev) => {
      const next = new Set(prev);
      next.add(event.slug);
      return next;
    });
    toast(`Registered for “${event.title}”`, "success");
  }

  const tabs: { key: TabKey; label: string; count?: number }[] = [
    { key: "browse", label: "Browse" },
    { key: "mine", label: "My Events", count: myEvents.length },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <AppPageHeader
        eyebrow="Community"
        title="Events"
        description="Masterclasses, meetups and webinars for the HR network — register in a tap and find them all under My Events."
      />

      {/* Brutalist tab chips */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Events sections">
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
          <section aria-label="Browse events">
            <div className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                  <Label htmlFor="event-search" className="sr-only">
                    Search events
                  </Label>
                  <Input
                    id="event-search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search events, speakers, cities…"
                    className="h-11 rounded-none border-[3px] border-ink bg-paper pl-9 font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label htmlFor="event-format" className="sr-only">
                      Filter by format
                    </Label>
                    <select
                      id="event-format"
                      value={format}
                      onChange={(e) => setFormat(e.target.value as "all" | EventFormat)}
                      className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="all">All formats</option>
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="event-access" className="sr-only">
                      Filter by access
                    </Label>
                    <select
                      id="event-access"
                      value={access}
                      onChange={(e) => setAccess(e.target.value as "all" | EventAccess)}
                      className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="all">All access</option>
                      <option value="Free">Free</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="event-category" className="sr-only">
                      Filter by category
                    </Label>
                    <select
                      id="event-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-11 w-full rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="all">All topics</option>
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              {browse.length} {browse.length === 1 ? "event" : "events"}
            </p>

            {browse.length ? (
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {browse.map((event) => (
                  <EventTile
                    key={event.slug}
                    event={event}
                    registered={registered.has(event.slug)}
                    onRegister={() => register(event)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4">
                <EmptyState
                  icon={Search}
                  title="No events match"
                  description="Try clearing a filter or searching for a different keyword."
                />
              </div>
            )}
          </section>
        )}

        {/* My Events */}
        {tab === "mine" && (
          <section aria-label="Your events">
            {myEvents.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {myEvents.map((event) => (
                  <EventTile
                    key={event.slug}
                    event={event}
                    registered
                    onRegister={() => register(event)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No events yet"
                description="Register for an event from the Browse tab and it will show up here."
                action={
                  <Button variant="secondary" size="sm" onClick={() => setTab("browse")}>
                    Browse events
                  </Button>
                }
              />
            )}
          </section>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Event tile ------------------------------- */

function EventTile({
  event,
  registered,
  onRegister,
}: {
  event: EventItem;
  registered: boolean;
  onRegister: () => void;
}) {
  const past = isPast(event.date);
  const catFill = CATEGORY_FILL[event.category] ?? "bg-cream text-ink";

  return (
    <article className="flex flex-col border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a]">
      <div className="flex items-stretch border-b-[3px] border-ink">
        {/* Date block */}
        <div className="flex w-20 shrink-0 flex-col items-center justify-center border-r-[3px] border-ink bg-red text-white">
          <span className="text-2xl font-black leading-none">{eventDay(event.date)}</span>
          <span className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wide text-white/80">
            {eventMonth(event.date)}
          </span>
        </div>
        <div className="min-w-0 flex-1 p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide",
                event.access === "Premium" ? "bg-ink text-yellow" : "bg-teal text-white",
              )}
            >
              {event.access}
            </span>
            <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
              {event.format}
            </span>
            <span
              className={cn(
                "border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide",
                catFill,
              )}
            >
              {event.category}
            </span>
          </div>
          <h3 className="mt-2 line-clamp-2 text-base font-black leading-snug text-foreground">
            <Link href={`/events/${event.slug}`} className="hover:underline">
              {event.title}
            </Link>
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <Mic className="size-3.5 shrink-0" aria-hidden />
          <span className="truncate">
            {event.speaker}
            <span className="text-muted-foreground/70"> · {event.speakerRole}</span>
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {event.format === "Online" ? (
              <Globe className="size-3.5" aria-hidden />
            ) : (
              <MapPin className="size-3.5" aria-hidden />
            )}
            {event.format === "Online" ? "Online" : event.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden /> {event.time}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t-[3px] border-ink pt-4">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
            <User className="size-3" aria-hidden /> {event.access === "Premium" ? "Members" : "Open"}
          </span>
          {past ? (
            <Button asChild variant="outline" size="sm">
              <Link href={`/events/${event.slug}`}>
                <PlayCircle className="size-4" /> Watch replay
              </Link>
            </Button>
          ) : (
            <Button
              variant={registered ? "secondary" : "accent"}
              size="sm"
              onClick={onRegister}
              disabled={registered}
            >
              {registered ? (
                <>
                  <Check className="size-4" /> Registered
                </>
              ) : (
                "Register"
              )}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
