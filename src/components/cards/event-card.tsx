import Link from "next/link";
import { Clock, MapPin, Globe, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { eventDay, eventMonth } from "@/lib/format";
import type { EventItem } from "@/lib/data/types";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <Card className="group relative flex-row items-stretch gap-0 overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-primary text-primary-foreground">
        <span className="font-display text-2xl font-extrabold leading-none">{eventDay(event.date)}</span>
        <span className="mt-1 text-xs font-semibold tracking-wide text-primary-foreground/80">{eventMonth(event.date)}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <Badge variant={event.access === "Premium" ? "coral" : "teal"}>{event.access}</Badge>
          <Badge variant="outline">{event.category}</Badge>
        </div>
        <h3 className="mt-2.5 line-clamp-2 font-display text-base font-semibold leading-snug text-foreground">
          <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0">
            {event.title}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {event.format === "Online" ? <Globe className="size-3.5" /> : <MapPin className="size-3.5" />}
            {event.format === "Online" ? "Online" : event.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" /> {event.time}
          </span>
        </div>
      </div>
      <ArrowUpRight className="absolute right-4 top-4 size-4 text-muted-foreground/50 transition-colors group-hover:text-brand" />
    </Card>
  );
}
