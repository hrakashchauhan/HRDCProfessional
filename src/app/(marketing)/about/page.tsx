import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/marketing/page-header";
import { MvgSection } from "@/components/marketing/sections/mvg-section";
import { CtaBand } from "@/components/marketing/sections/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "HRDC Professional is India's HR community — 8 years of service, 3,20,000+ members, built by HRs, for HRs. Meet the story, mission and people behind the movement.",
};

const proof = [
  { v: "8+", l: "Years of service", fill: "bg-yellow" },
  { v: "3,20,000+", l: "Community members", fill: "bg-teal text-white" },
  { v: "25+", l: "Cities with meetups", fill: "bg-cobalt text-white" },
];

const whys = [
  {
    t: "By HRs, for HRs",
    d: "Every part of HRDC is shaped by practitioners who do this job every day — not by outsiders guessing at it.",
    fill: "bg-yellow",
  },
  {
    t: "Community over content",
    d: "Anyone can publish articles. We build relationships, meetups and mentorship that actually change careers.",
    fill: "bg-paper",
  },
  {
    t: "Trust, verified",
    d: "Verified jobs, real members, genuine conversations. We protect the signal so you don't drown in noise.",
    fill: "bg-red text-white",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={
          <>
            A movement, not a directory —{" "}
            <span className="inline-block bg-red px-2 text-white">built by HRs, for HRs.</span>
          </>
        }
        lede="HRDC Professional began with a simple belief: HR is the most human job in any company, and it deserves a community that sees it. Eight years on, that community is 3,20,000+ strong."
      />

      {/* Origin story */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-block border-[3px] border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">
                Our story
              </span>
              <h2 className="mt-6 text-balance text-3xl font-black uppercase leading-[1.02] tracking-[-0.025em] text-foreground sm:text-4xl">
                It started with the work no one sees.
              </h2>
              <div className="mt-6 space-y-4 text-lg font-medium leading-relaxed text-muted-foreground">
                <p>
                  Founded by <strong className="font-black text-foreground">Diwakar Chauhan</strong>, an HR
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
              <div className="grid gap-4">
                {proof.map((p) => (
                  <div
                    key={p.l}
                    className={`flex items-baseline justify-between border-[3px] border-ink px-6 py-7 shadow-[5px_5px_0_#0a0a0a] ${p.fill}`}
                  >
                    <span className="text-4xl font-black tracking-[-0.025em]">{p.v}</span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">{p.l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <MvgSection />

      {/* Why HRDC */}
      <Section>
        <Container>
          <Reveal>
            <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_#0a0a0a]">
              The difference
            </span>
            <h2 className="mt-6 max-w-2xl text-balance text-3xl font-black uppercase leading-[1.02] tracking-[-0.025em] text-foreground sm:text-4xl">
              Why HRDC?
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {whys.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.07} className="h-full">
                <div
                  className={`flex h-full flex-col border-[3px] border-ink p-6 shadow-[5px_5px_0_#0a0a0a] ${w.fill}`}
                >
                  <h3 className="text-xl font-black uppercase tracking-tight">{w.t}</h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed opacity-80">{w.d}</p>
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
