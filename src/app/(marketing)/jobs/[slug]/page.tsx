import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, IndianRupee, BadgeCheck, Briefcase, ArrowLeft, Lock, Check } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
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
          <Link href="/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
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
                <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-brand-50 font-display text-lg font-bold text-brand">
                  {job.companyInitials}
                </div>
                <div>
                  <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                    {job.title}
                  </h1>
                  <p className="mt-1 text-lg text-muted-foreground">{job.company}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {job.verified && (
                  <Badge variant="teal">
                    <BadgeCheck /> Verified
                  </Badge>
                )}
                <Badge variant="outline">{job.type}</Badge>
                <Badge variant="outline">{job.level}</Badge>
                <Badge variant="outline">{job.domain}</Badge>
                {job.remote && <Badge variant="outline">Remote</Badge>}
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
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

              {job.summary && <p className="mt-8 text-lg leading-relaxed text-foreground/85">{job.summary}</p>}

              {job.responsibilities && (
                <div className="mt-8">
                  <h2 className="font-display text-xl font-semibold text-foreground">What you&apos;ll do</h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-foreground/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-red" /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements && (
                <div className="mt-8">
                  <h2 className="font-display text-xl font-semibold text-foreground">What you&apos;ll bring</h2>
                  <ul className="mt-4 flex flex-col gap-3">
                    {job.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-foreground/85">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-red" /> {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Apply sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="font-display text-lg font-semibold text-foreground">Apply to this role</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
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
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tags</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <Badge key={t} variant="default">
                        {t}
                      </Badge>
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
