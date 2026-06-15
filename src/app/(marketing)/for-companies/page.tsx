import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Target, Megaphone, Check } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/marketing/page-header";
import { SectionHeading } from "@/components/marketing/section-heading";

export const metadata: Metadata = {
  title: "For Companies",
  description:
    "Hire verified HR talent and reach 3,20,000+ HR professionals. Post HR-exclusive jobs, sponsor events, and build your employer brand with HRDC Professional.",
};

const values = [
  {
    icon: Target,
    t: "Reach HR talent directly",
    d: "Put your roles in front of 3,20,000+ HR professionals who are exactly who you're hiring — no spray-and-pray.",
    fill: "bg-yellow",
    iconFill: "bg-ink text-yellow",
  },
  {
    icon: ShieldCheck,
    t: "Verified, quality candidates",
    d: "A focused community means engaged, real applicants — not a flood of irrelevant CVs.",
    fill: "bg-teal text-white",
    iconFill: "bg-paper text-ink",
  },
  {
    icon: Megaphone,
    t: "Build your employer brand",
    d: "Sponsor events, host masterclasses, and become a name HR professionals trust and recommend.",
    fill: "bg-cobalt text-white",
    iconFill: "bg-yellow text-ink",
  },
];

const stats = [
  { v: "3,20,000+", l: "HR professionals" },
  { v: "25+", l: "Cities reached" },
  { v: "100%", l: "HR-only audience" },
];

const steps = [
  "Create your company profile",
  "Post a verified HR role",
  "Review applicants & shortlist",
  "Hire — and come back for the next one",
];

export default function ForCompaniesPage() {
  return (
    <>
      <PageHeader
        eyebrow="For companies & recruiters"
        title={
          <>
            Hire HR talent <span className="inline-block bg-red px-2 text-white">that actually fits.</span>
          </>
        }
        lede="Stop posting HR roles into the void. Reach a focused community of 3,20,000+ HR professionals — from freshers to CHROs — who are engaged, verified and ready."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="accent" size="lg">
            <Link href="/signup">Post a job</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Talk to us</Link>
          </Button>
        </div>
      </PageHeader>

      {/* Verified-talent proof bar */}
      <Section className="border-b-[3px] border-ink bg-ink py-12 sm:py-14">
        <Container>
          <div className="grid gap-px overflow-hidden border-[3px] border-yellow bg-yellow sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.l} className="flex flex-col items-center gap-1 bg-ink px-6 py-8 text-center">
                <span className="text-4xl font-black tracking-[-0.025em] text-yellow sm:text-5xl">{s.v}</span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  {s.l}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Why HRDC"
            title={
              <>
                Verified talent.{" "}
                <span className="inline-block bg-ink px-2 text-yellow">Zero noise.</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.07} className="h-full">
                <div
                  className={`flex h-full flex-col border-[3px] border-ink p-6 shadow-[5px_5px_0_#0a0a0a] ${v.fill}`}
                >
                  <span className={`grid size-12 place-items-center border-[3px] border-ink ${v.iconFill}`}>
                    <v.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-black uppercase tracking-tight">{v.t}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed opacity-80">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t-[3px] border-ink bg-cream">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" eyebrow="How it works" title="From post to hire, simply." />
              <ul className="mt-10 flex flex-col gap-4">
                {steps.map((s, i) => (
                  <Reveal as="li" key={s} delay={i * 0.06}>
                    <div className="flex items-start gap-4">
                      <span className="grid size-9 shrink-0 place-items-center border-[3px] border-ink bg-yellow font-mono text-sm font-black text-ink shadow-[3px_3px_0_#0a0a0a]">
                        {i + 1}
                      </span>
                      <span className="pt-1 text-lg font-bold text-foreground">{s}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={0.1}>
              <div className="border-[3px] border-ink bg-paper p-8 shadow-[7px_7px_0_#e40303]">
                <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                  Get started
                </span>
                <p className="mt-5 text-4xl font-black uppercase tracking-[-0.025em] text-foreground">
                  Free to begin
                </p>
                <p className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground">
                  Post your first verified HR role at no cost. Sponsorships and featured placements are available as you
                  grow.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {["Verified job badge", "Applicant tracking", "Company profile", "Event sponsorship options"].map(
                    (f) => (
                      <li key={f} className="flex items-center gap-3 text-sm font-bold text-foreground">
                        <span className="grid size-6 shrink-0 place-items-center border-2 border-ink bg-teal text-white">
                          <Check className="size-3.5" />
                        </span>
                        {f}
                      </li>
                    ),
                  )}
                </ul>
                <Button asChild variant="accent" size="lg" className="mt-8 w-full">
                  <Link href="/signup">Post a job free</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
