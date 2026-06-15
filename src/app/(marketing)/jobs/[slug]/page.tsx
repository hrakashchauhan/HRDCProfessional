import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, IndianRupee, BadgeCheck, Briefcase, ArrowLeft, Lock, Check } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllJobs, getJobBySlug } from "@/lib/data";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return getAllJobs().map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: "Job not found" };
  return {
    title: `${job.title} at ${job.company}`,
    description: job.summary ?? `${job.title} — a verified HR role at ${job.company}, ${job.location}.`,
  };
}

const metaChip = "border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink";

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    employmentType: job.type,
    hiringOrganization: { "@type": "Organization", name: job.company },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "IN" } },
    description: job.summary,
    industry: "Human Resources",
    url: `${siteConfig.url}/jobs/${job.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Section className="pb-0 pt-10">
        <Container>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground hover:text-red"
          >
            <ArrowLeft className="size-4" /> All jobs
          </Link>
        </Container>
      </Section>

      <Section className="pt-8">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main */}
            <div className="lg:col-span-8">
              <div className="flex items-start gap-4">
                <div className="grid size-14 shrink-0 place-items-center border-[3px] border-ink bg-yellow text-lg font-black text-ink shadow-[4px_4px_0_#0a0a0a]">
                  {job.companyInitials}
                </div>
                <div>
                  <h1 className="text-3xl font-black uppercase leading-[1.0] tracking-[-0.025em] text-foreground sm:text-4xl">
                    {job.title}
                  </h1>
                  <p className="mt-2 text-lg font-bold text-muted-foreground">{job.company}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {job.verified && (
                  <span className="inline-flex items-center gap-1 border-2 border-ink bg-teal px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                    <BadgeCheck className="size-3.5" /> Verified
                  </span>
                )}
                <span className={metaChip}>{job.type}</span>
                <span className={metaChip}>{job.level}</span>
                <span className={metaChip}>{job.domain}</span>
                {job.remote && <span className={metaChip}>Remote</span>}
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" /> {job.location}
                </span>
                {job.salaryRange && (
                  <span className="inline-flex items-center gap-1">
                    <IndianRupee className="size-4" /> {job.salaryRange.replace("₹", "")}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="size-4" /> Posted {job.postedAgo}
                </span>
              </div>

              {job.summary && (
                <p className="mt-8 border-l-[5px] border-red pl-5 text-lg font-medium leading-relaxed text-foreground/85">
                  {job.summary}
                </p>
              )}

              {job.responsibilities && (
                <div className="mt-10">
                  <h2 className="text-xl font-black uppercase tracking-[-0.01em] text-foreground">What you&apos;ll do</h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-3 font-medium text-foreground/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-red" aria-hidden /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements && (
                <div className="mt-10">
                  <h2 className="text-xl font-black uppercase tracking-[-0.01em] text-foreground">What you&apos;ll bring</h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {job.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-3 font-medium text-foreground/85">
                        <span className="mt-2 size-2 shrink-0 border-2 border-ink bg-cobalt" aria-hidden /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Apply sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 border-[3px] border-ink bg-card p-6 shadow-[5px_5px_0_#0a0a0a]">
                <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                  Apply to this role
                </span>
                <p className="mt-4 text-sm font-medium leading-relaxed text-muted-foreground">
                  Applying is free for members. Sign in to apply and track your application in one place.
                </p>
                <Button asChild variant="accent" size="lg" className="mt-5 w-full">
                  <Link href="/signup">
                    <Lock className="size-4" /> Sign in to apply
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="mt-3 w-full">
                  <Link href="/jobs">Browse more roles</Link>
                </Button>
                <div className="mt-6 border-t-[3px] border-ink pt-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Tags</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
