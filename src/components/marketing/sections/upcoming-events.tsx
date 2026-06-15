import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { EventCard } from "@/components/cards/event-card";
import { getUpcomingEvents } from "@/lib/data";

export function UpcomingEvents() {
  const events = getUpcomingEvents(3);
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="flex flex-col gap-4">
            <span className="inline-block border-[3px] border-ink bg-teal px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              Events, Webinars & Meetups
            </span>
            <h2 className="max-w-xl text-balance text-[2rem] font-black leading-[1.02] tracking-[-0.025em] text-ink sm:text-[2.75rem]">
              LEARN, NETWORK &amp; SHOW UP —{" "}
              <mark className="mark-yellow bg-transparent">ONLINE AND IN YOUR CITY.</mark>
            </h2>
          </Reveal>
          <Reveal>
            <Link
              href="/events"
              className="inline-flex shrink-0 items-center gap-2 border-[3px] border-ink bg-paper px-5 py-3 font-bold shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
            >
              See all events <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {events.map((event, i) => (
            <Reveal key={event.slug} delay={i * 0.06} className="h-full">
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
