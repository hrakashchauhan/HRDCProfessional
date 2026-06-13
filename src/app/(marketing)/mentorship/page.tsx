import type { Metadata } from "next";
import Link from "next/link";
import { UserSearch, MessagesSquare, Rocket, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PageHeader } from "@/components/marketing/page-header";
import { SectionHeading } from "@/components/marketing/section-heading";
import { CtaBand } from "@/components/marketing/sections/cta-band";
import { getMentors } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mentorship",
  description:
    "Find an HR mentor or become one. Career planning, interview prep and leadership readiness — guided by senior HR leaders who've been there.",
};

const steps = [
  { icon: UserSearch, t: "Find your mentor", d: "Browse senior HRs by domain and focus, and request a match that fits your goals." },
  { icon: MessagesSquare, t: "Meet & learn", d: "Book 1:1 sessions for career planning, interview prep or honest, specific advice." },
  { icon: Rocket, t: "Grow faster", d: "Apply what you learn, track your progress, and pay it forward as you rise." },
];

export default function MentorshipPage() {
  const mentors = getMentors();
  return (
    <>
      <PageHeader
        eyebrow="Mentorship & guidance"
        title={
          <>
            The fastest way to grow is to <span className="red-accent font-semibold">learn from someone who&apos;s done it.</span>
          </>
        }
        lede="Career planning, interview prep, leadership readiness — guided by senior HR leaders from the community. Mentorship runs both ways: get guidance, then give it."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="accent" size="lg">
            <Link href="/signup">Find a mentor</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/signup">Become a mentor</Link>
          </Button>
        </div>
      </PageHeader>

      <Section>
        <Container>
          <SectionHeading align="left" eyebrow="How it works" title="Three steps to a mentor" />
          <div className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.07}>
                <div className="border-t-2 border-ink/80 pt-5">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl font-medium text-red">{String(i + 1).padStart(2, "0")}</span>
                    <s.icon className="size-5 text-muted-foreground" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{s.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-secondary text-secondary-foreground">
        <Container>
          <SectionHeading align="left" eyebrow="Meet the mentors" title="Senior HRs, ready to help" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.06} className="h-full">
                <Card className="h-full gap-0 p-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-12">
                      <AvatarFallback>{m.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-display text-base font-semibold text-foreground">{m.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {m.role} · {m.company}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{m.focus}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {m.domains.map((d) => (
                      <Badge key={d} variant="default">
                        {d}
                      </Badge>
                    ))}
                    <span className="ml-auto text-xs text-muted-foreground">{m.years} yrs</span>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 inline-flex items-center gap-2 text-sm text-secondary-foreground">
              Sign in to request a mentor match.
              <Link href="/signup" className="inline-flex items-center gap-1 font-semibold text-red-deep hover:underline">
                Join free <ArrowRight className="size-4" />
              </Link>
            </p>
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
