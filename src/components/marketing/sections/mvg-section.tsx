import { Telescope, Target, Flag } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const items = [
  {
    icon: Telescope,
    label: "Our Vision",
    text: "Transform HR from a support function into a strategic force that shapes how India works.",
  },
  {
    icon: Target,
    label: "Our Mission",
    text: "Be the most trusted community for HR professionals and companies — bridging knowledge with practice, talent with opportunity.",
  },
  {
    icon: Flag,
    label: "Our Goal",
    text: "To be the first choice for HRs and companies — connecting people with a powerful, supportive network.",
  },
];

export function MvgSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-soft md:grid-cols-3 md:divide-x md:divide-y-0">
            {items.map((it) => (
              <div key={it.label} className="flex flex-col gap-4 p-8 lg:p-10">
                <div className="grid size-12 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <it.icon className="size-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">{it.label}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{it.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
