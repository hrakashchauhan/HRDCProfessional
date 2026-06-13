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
              Six pillars. One community
              <br className="hidden sm:block" /> that has your back.
            </>
          }
          description="Everything HRDC offers is built to move your career forward — and to make HR feel a lot less lonely along the way."
        />

        <div className="mt-14 grid gap-x-12 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = icons[p.icon] ?? Users;
            return (
              <Reveal key={p.id} delay={(i % 3) * 0.06}>
                <Link
                  href={p.href}
                  className="group relative flex h-full flex-col border-t-2 border-ink/85 py-7 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl font-medium leading-none text-red transition-transform duration-300 group-hover:-translate-y-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon className="size-6 text-muted-foreground transition-colors group-hover:text-red" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-red-deep">
                    Learn more
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
