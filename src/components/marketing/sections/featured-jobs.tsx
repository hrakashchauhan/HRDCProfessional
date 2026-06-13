import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Spark } from "@/components/brand/spark";
import { JobCard } from "@/components/cards/job-card";
import { getFeaturedJobs } from "@/lib/data";

export function FeaturedJobs() {
  const jobs = getFeaturedJobs(4);
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">
              <Spark className="size-3.5 text-accent" /> HR-Exclusive Job Hub
            </span>
            <h2 className="max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-[2.75rem]">
              Verified HR roles, hand-picked for the community
            </h2>
          </Reveal>
          <Reveal>
            <Button asChild variant="outline" size="lg" className="shrink-0">
              <Link href="/jobs">
                Explore all jobs <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={i * 0.05} className="h-full">
              <JobCard job={job} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
