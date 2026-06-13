import type { Metadata } from "next";
import Link from "next/link";
import { Users, Megaphone, Briefcase, CalendarDays, Award, Compass, ArrowRight, type LucideIcon } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/marketing/page-header";
import { Spotlight } from "@/components/marketing/sections/spotlight";
import { CtaBand } from "@/components/marketing/sections/cta-band";
import { getPillars } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Community",
  description:
    "The six pillars of HRDC Professional — Community, Voice of HR, the Job Hub, Events, Recognition and Mentorship. Everything a modern HR professional needs, in one place.",
};

const icons: Record<string, LucideIcon> = { Users, Megaphone, Briefcase, CalendarDays, Award, Compass };

const highlights: Record<string, string[]> = {
  community: ["Domain-based groups", "Peer Q&A, no judgement", "Active across 25+ cities"],
  voice: ["Publish long-form posts", "Get feedback from leaders", "Build your personal brand"],
  jobs: ["HR-only, verified roles", "Save & track applications", "Across every level"],
  events: ["Free webinars & meetups", "Premium masterclasses", "Replays on demand"],
  recognition: ["Member spotlights", "Celebrate milestones", "Be seen for your work"],
  mentorship: ["1:1 guidance", "Interview prep", "Become a mentor too"],
};

export default function CommunityPage() {
  const pillars = getPillars();
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title={
          <>
            Six pillars. One community <span className="red-accent font-semibold">that has your back.</span>
          </>
        }
        lede="HRDC isn't a brochure or a feed you scroll past. It's a living community with six ways to grow your career, your network and your voice."
      >
        <Button asChild variant="accent" size="lg">
          <Link href="/signup">Join free</Link>
        </Button>
      </PageHeader>

      <Section>
        <Container>
          <div className="flex flex-col">
            {pillars.map((p, i) => {
              const Icon = icons[p.icon] ?? Users;
              const reversed = i % 2 === 1;
              return (
                <Reveal key={p.id}>
                  <div
                    className={cn(
                      "grid items-center gap-8 border-t border-border py-12 lg:grid-cols-2 lg:gap-16",
                      i === 0 && "border-t-0 pt-0",
                    )}
                  >
                    <div className={cn(reversed && "lg:order-2")}>
                      <div className="flex items-center gap-4">
                        <span className="font-display text-5xl font-medium leading-none text-red">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="grid size-12 place-items-center rounded-lg bg-primary text-primary-foreground">
                          <Icon className="size-6" />
                        </div>
                      </div>
                      <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground">{p.title}</h2>
                      <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted-foreground">{p.blurb}</p>
                      <Link
                        href={p.href}
                        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-red-deep hover:underline"
                      >
                        Explore {p.title.split(" ")[0].toLowerCase()} <ArrowRight className="size-4" />
                      </Link>
                    </div>

                    <div className={cn(reversed && "lg:order-1")}>
                      <div className="rounded-2xl border border-border bg-secondary p-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">What you get</p>
                        <ul className="mt-5 flex flex-col gap-3">
                          {(highlights[p.id] ?? []).map((h) => (
                            <li key={h} className="flex items-center gap-3 text-secondary-foreground">
                              <span className="size-1.5 rounded-full bg-red" />
                              <span className="font-medium">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <div id="spotlight">
        <Spotlight />
      </div>
      <CtaBand />
    </>
  );
}
