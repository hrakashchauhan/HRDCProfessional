import Link from "next/link";
import { Clock, MapPin, Globe, ArrowUpRight } from "lucide-react";
import { eventDay, eventMonth } from "@/lib/format";
import type { EventItem } from "@/lib/data/types";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <div className="group relative flex flex-row items-stretch border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none overflow-hidden">
      {/* Date block */}
      <div className="flex w-20 shrink-0 flex-col items-center justify-center border-r-[3px] border-ink bg-red text-white">
        <span className="text-2xl font-black leading-none">{eventDay(event.date)}</span>
        <span className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wide text-white/80">
          {eventMonth(event.date)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          <span className={`border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${event.access === "Premium" ? "bg-ink text-yellow" : "bg-teal text-white"}`}>
            {event.access}
          </span>
          <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
            {event.category}
          </span>
        </div>
        <h3 className="mt-2 line-clamp-2 text-base font-black leading-snug text-foreground">
          <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0">
            {event.title}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2.5 font-mono text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {event.format === "Online" ? <Globe className="size-3.5" /> : <MapPin className="size-3.5" />}
            {event.format === "Online" ? "Online" : event.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" /> {event.time}
          </span>
        </div>
      </div>
      <ArrowUpRight className="absolute right-3 top-3 size-4 text-muted-foreground/40 transition-colors group-hover:text-red" />
    </div>
  );
}
