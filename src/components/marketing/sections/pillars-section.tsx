import Link from "next/link";
import { Users, Megaphone, Briefcase, CalendarDays, Award, Compass, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/marketing/section-heading";
import { getPillars } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Users,
  Megaphone,
  Briefcase,
  CalendarDays,
  Award,
  Compass,
};

/* Alternating fill per pillar for the collage feel */
const fills = [
  "bg-paper",
  "bg-yellow",
  "bg-paper",
  "bg-teal text-white [&_p]:text-white/75 [&_span]:text-white [&_svg]:text-white/60",
  "bg-red text-white [&_p]:text-white/70 [&_span]:text-white [&_svg]:text-white/60",
  "bg-paper",
];

export function PillarsSection() {
  const pillars = getPillars();
  return (
    <Section id="pillars">
      <Container>
        <SectionHeading
          align="left"
          eyebrow="What we do"
          title={
            <>
              Six pillars.{" "}
              <span className="inline-block bg-ink px-2 text-yellow">
                No fluff.
              </span>
            </>
          }
          description="Everything HRDC offers is built to move your career forward — and to make HR feel a lot less lonely along the way."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = icons[p.icon] ?? Users;
            return (
              <Reveal key={p.id} delay={(i % 3) * 0.06}>
                <Link
                  href={p.href}
                  className={`group relative flex h-full flex-col border-[3px] border-ink p-6 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none ${fills[i] ?? "bg-paper"}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-4xl font-black leading-none text-ink/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon className="size-6 text-muted-foreground" />
                  </div>
                  <h3 className="mt-5 text-xl font-black uppercase tracking-tight text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-muted-foreground">
                    {p.blurb}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wide text-foreground">
                    Learn more
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
