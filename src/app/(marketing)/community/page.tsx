import type { Metadata } from "next";
import Link from "next/link";
import { Users, Megaphone, Briefcase, CalendarDays, Award, Compass, ArrowUpRight, Check, type LucideIcon } from "lucide-react";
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

/* Alternating fills give each pillar block a distinct collage panel. */
const numberFills = ["bg-yellow", "bg-teal text-white", "bg-red text-white", "bg-cobalt text-white", "bg-yellow", "bg-teal text-white"];
const panelFills = ["bg-cream", "bg-paper", "bg-yellow", "bg-paper", "bg-cream", "bg-paper"];

export default function CommunityPage() {
  const pillars = getPillars();
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title={
          <>
            Six pillars. One community{" "}
            <span className="inline-block bg-red px-2 text-white">that has your back.</span>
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
          <div className="flex flex-col gap-12 lg:gap-16">
            {pillars.map((p, i) => {
              const Icon = icons[p.icon] ?? Users;
              const reversed = i % 2 === 1;
              return (
                <Reveal key={p.id}>
                  <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                    <div className={cn(reversed && "lg:order-2")}>
                      <div className="flex items-center gap-4">
                        <span
                          className={cn(
                            "grid size-16 place-items-center border-[3px] border-ink font-mono text-2xl font-black shadow-[4px_4px_0_#0a0a0a]",
                            numberFills[i] ?? "bg-yellow",
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="grid size-12 place-items-center border-[3px] border-ink bg-ink text-paper">
                          <Icon className="size-6" />
                        </span>
                      </div>
                      <h2 className="mt-6 text-3xl font-black uppercase leading-[1.02] tracking-[-0.025em] text-foreground">
                        {p.title}
                      </h2>
                      <p className="mt-3 max-w-lg text-lg font-medium leading-relaxed text-muted-foreground">
                        {p.blurb}
                      </p>
                      <Button asChild variant="outline" size="default" className="mt-6">
                        <Link href={p.href}>
                          Explore {p.title.split(" ")[0].toLowerCase()}
                          <ArrowUpRight className="size-4" />
                        </Link>
                      </Button>
                    </div>

                    <div className={cn(reversed && "lg:order-1")}>
                      <div
                        className={cn(
                          "border-[3px] border-ink p-8 shadow-[6px_6px_0_#0a0a0a]",
                          panelFills[i] ?? "bg-paper",
                        )}
                      >
                        <span className="inline-block border-[3px] border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">
                          What you get
                        </span>
                        <ul className="mt-6 flex flex-col gap-4">
                          {(highlights[p.id] ?? []).map((h) => (
                            <li key={h} className="flex items-center gap-3 text-foreground">
                              <span className="grid size-6 shrink-0 place-items-center border-2 border-ink bg-teal text-white">
                                <Check className="size-3.5" />
                              </span>
                              <span className="font-bold">{h}</span>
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
