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
  { icon: Target, t: "Reach HR talent directly", d: "Put your roles in front of 3,20,000+ HR professionals who are exactly who you're hiring — no spray-and-pray." },
  { icon: ShieldCheck, t: "Verified, quality candidates", d: "A focused community means engaged, real applicants — not a flood of irrelevant CVs." },
  { icon: Megaphone, t: "Build your employer brand", d: "Sponsor events, host masterclasses, and become a name HR professionals trust and recommend." },
];

const steps = ["Create your company profile", "Post a verified HR role", "Review applicants & shortlist", "Hire — and come back for the next one"];

export default function ForCompaniesPage() {
  return (
    <>
      <PageHeader
        eyebrow="For companies & recruiters"
        title={
          <>
            Hire HR talent <span className="red-accent font-semibold">that actually fits.</span>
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

      <Section>
        <Container>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.07}>
                <div className="border-t-2 border-ink/85 pt-6">
                  <div className="grid size-12 place-items-center rounded-lg bg-primary text-primary-foreground">
                    <v.icon className="size-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{v.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-secondary text-secondary-foreground">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading align="left" eyebrow="How it works" title="From post to hire, simply." />
              <ul className="mt-8 flex flex-col gap-4">
                {steps.map((s, i) => (
                  <Reveal as="li" key={s} delay={i * 0.06}>
                    <div className="flex items-start gap-4">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {i + 1}
                      </span>
                      <span className="text-lg font-medium text-ink">{s}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">Get started</p>
                <p className="mt-3 font-display text-3xl font-semibold text-foreground">Free to begin</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Post your first verified HR role at no cost. Sponsorships and featured placements are available as you grow.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {["Verified job badge", "Applicant tracking", "Company profile", "Event sponsorship options"].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className="size-4 text-red" /> {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="accent" size="lg" className="mt-7 w-full">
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
