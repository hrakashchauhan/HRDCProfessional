import { Container, Section } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

/** Brutalist loading state for the public events page — hero header + explorer grid. */
export default function EventsLoading() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading events">
      {/* Hero header (mirrors PageHeader) */}
      <section className="border-b-[3px] border-ink bg-paper">
        <Container className="py-14 sm:py-18 lg:py-20">
          <Skeleton className="h-7 w-52 border-[3px] border-ink bg-yellow shadow-[4px_4px_0_#0a0a0a]" />
          <Skeleton className="mt-6 h-14 w-full max-w-3xl" />
          <Skeleton className="mt-3 h-14 w-2/3 max-w-2xl" />
          <Skeleton className="mt-5 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-8 h-12 w-40 border-[3px] border-ink" />
        </Container>
      </section>

      {/* Explorer */}
      <Section>
        <Container>
          {/* Filter rail */}
          <div className="mb-6 flex flex-wrap gap-2.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-28 border-2 border-ink" />
            ))}
          </div>
          {/* Event card grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-60 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
