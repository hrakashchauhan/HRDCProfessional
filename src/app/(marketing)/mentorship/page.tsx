import type { Metadata } from "next";
import Link from "next/link";
import { UserSearch, MessagesSquare, Rocket, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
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
  {
    icon: UserSearch,
    t: "Find your mentor",
    d: "Browse senior HRs by domain and focus, and request a match that fits your goals.",
    fill: "bg-yellow",
  },
  {
    icon: MessagesSquare,
    t: "Meet & learn",
    d: "Book 1:1 sessions for career planning, interview prep or honest, specific advice.",
    fill: "bg-teal text-white",
  },
  {
    icon: Rocket,
    t: "Grow faster",
    d: "Apply what you learn, track your progress, and pay it forward as you rise.",
    fill: "bg-cobalt text-white",
  },
];

/* Rotating accent for mentor card avatars keeps the grid collage-like. */
const avatarFills = ["bg-yellow text-ink", "bg-teal text-white", "bg-red text-white", "bg-cobalt text-white"];

export default function MentorshipPage() {
  const mentors = getMentors();
  return (
    <>
      <PageHeader
        eyebrow="Mentorship & guidance"
        title={
          <>
            The fastest way to grow is to{" "}
            <span className="inline-block bg-red px-2 text-white">learn from someone who&apos;s done it.</span>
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
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.07} className="h-full">
                <div
                  className={`flex h-full flex-col border-[3px] border-ink p-6 shadow-[5px_5px_0_#0a0a0a] ${s.fill}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-4xl font-black leading-none opacity-30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <s.icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black uppercase tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed opacity-80">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t-[3px] border-ink bg-cream">
        <Container>
          <SectionHeading align="left" eyebrow="Meet the mentors" title="Senior HRs, ready to help" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.06} className="h-full">
                <div className="flex h-full flex-col border-[3px] border-ink bg-paper p-6 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none">
                  <div className="flex items-center gap-3">
                    <Avatar className={`size-12 border-[3px] border-ink ${avatarFills[i % avatarFills.length]}`}>
                      <AvatarFallback className="bg-transparent font-black text-current">{m.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-base font-black uppercase tracking-tight text-foreground">{m.name}</p>
                      <p className="truncate font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                        {m.role} · {m.company}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm font-medium leading-relaxed text-muted-foreground">{m.focus}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t-[3px] border-ink pt-4">
                    {m.domains.map((d) => (
                      <span
                        key={d}
                        className="border-2 border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink"
                      >
                        {d}
                      </span>
                    ))}
                    <span className="ml-auto font-mono text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      {m.years} yrs
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 inline-flex flex-wrap items-center gap-2 font-medium text-foreground">
              Sign in to request a mentor match.
              <Link
                href="/signup"
                className="inline-flex items-center gap-1 font-mono text-sm font-bold uppercase tracking-wide text-red hover:underline"
              >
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
