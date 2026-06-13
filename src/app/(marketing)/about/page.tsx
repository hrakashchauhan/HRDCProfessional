import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/marketing/page-header";
import { MvgSection } from "@/components/marketing/sections/mvg-section";
import { CtaBand } from "@/components/marketing/sections/cta-band";
import { Spark } from "@/components/brand/spark";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "HRDC Professional is India's HR community — 8 years of service, 3,20,000+ members, built by HRs, for HRs. Meet the story, mission and people behind the movement.",
};

const proof = [
  { v: "8+", l: "Years of service" },
  { v: "3,20,000+", l: "Community members" },
  { v: "25+", l: "Cities with meetups" },
];

const whys = [
  { t: "By HRs, for HRs", d: "Every part of HRDC is shaped by practitioners who do this job every day — not by outsiders guessing at it." },
  { t: "Community over content", d: "Anyone can publish articles. We build relationships, meetups and mentorship that actually change careers." },
  { t: "Trust, verified", d: "Verified jobs, real members, genuine conversations. We protect the signal so you don't drown in noise." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={
          <>
            A movement, not a directory —{" "}
            <span className="red-accent font-semibold">built by HRs, for HRs.</span>
          </>
        }
        lede="HRDC Professional began with a simple belief: HR is the most human job in any company, and it deserves a community that sees it. Eight years on, that community is 3,20,000+ strong."
      />

      {/* Origin story */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">
                <Spark className="size-3.5 text-accent" /> Our story
              </span>
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
                It started with the work no one sees.
              </h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Founded by <strong className="font-semibold text-foreground">Diwakar Chauhan</strong>, an HR
                  professional who knew the reality first-hand — the late nights, the countless resumes screened, the
                  policies drafted, the cultures quietly shaped — HRDC set out to give HR a home.
                </p>
                <p>
                  What began as a few WhatsApp groups grew into one of India&apos;s largest HR communities: a place to
                  find peers, jobs, mentors and a voice. Today, members span every domain and every career stage, from
                  freshers to CHROs, across more than 25 cities.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border">
                {proof.map((p) => (
                  <div key={p.l} className="flex items-baseline justify-between bg-card px-6 py-7">
                    <span className="font-display text-4xl font-semibold tracking-tight text-red">{p.v}</span>
                    <span className="text-sm font-medium text-muted-foreground">{p.l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <MvgSection />

      {/* Why HRDC */}
      <Section className="bg-secondary text-secondary-foreground">
        <Container>
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
              Why HRDC?
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-3">
            {whys.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.07}>
                <div className="border-t-2 border-ink/80 pt-5">
                  <h3 className="font-display text-lg font-semibold text-ink">{w.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-12">
              <Button asChild variant="accent" size="lg">
                <Link href="/signup">Join the community</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
