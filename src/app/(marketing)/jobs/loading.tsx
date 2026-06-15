import { Container, Section } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

/** Brutalist loading state for the public jobs hub — hero header + explorer grid. */
export default function JobsLoading() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading jobs">
      {/* Hero header (mirrors PageHeader) */}
      <section className="border-b-[3px] border-ink bg-paper">
        <Container className="py-14 sm:py-18 lg:py-20">
          <Skeleton className="h-7 w-44 border-[3px] border-ink bg-yellow shadow-[4px_4px_0_#0a0a0a]" />
          <Skeleton className="mt-6 h-14 w-full max-w-3xl" />
          <Skeleton className="mt-3 h-14 w-3/4 max-w-2xl" />
          <Skeleton className="mt-5 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-8 h-12 w-44 border-[3px] border-ink" />
        </Container>
      </section>

      {/* Explorer */}
      <Section>
        <Container>
          {/* Filter rail */}
          <div className="mb-6 flex flex-wrap gap-2.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-24 border-2 border-ink" />
            ))}
          </div>
          {/* Job card grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <Skeleton key={i} className="h-52 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
