import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { JobCard } from "@/components/cards/job-card";
import { getFeaturedJobs } from "@/lib/data";

export function FeaturedJobs() {
  const jobs = getFeaturedJobs(4);
  return (
    <Section className="bg-cream">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="flex flex-col gap-4">
            <span className="inline-block border-[3px] border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">
              HR-Exclusive Job Hub
            </span>
            <h2 className="max-w-xl text-balance text-[2rem] font-black leading-[1.02] tracking-[-0.025em] text-ink sm:text-[2.75rem]">
              VERIFIED HR ROLES,{" "}
              <span className="inline-block bg-red px-2 text-white">
                HAND-PICKED
              </span>{" "}
              FOR THE COMMUNITY.
            </h2>
          </Reveal>
          <Reveal>
            <Link
              href="/jobs"
              className="inline-flex shrink-0 items-center gap-2 border-[3px] border-ink bg-paper px-5 py-3 font-bold shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
            >
              Explore all jobs <ArrowRight className="size-4" />
            </Link>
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
