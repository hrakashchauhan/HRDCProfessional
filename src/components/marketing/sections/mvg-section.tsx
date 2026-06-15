import { Telescope, Target, Flag } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const items = [
  {
    icon: Telescope,
    label: "Our Vision",
    text: "Transform HR from a support function into a strategic force that shapes how India works.",
    fill: "bg-paper border-ink",
    iconFill: "bg-ink text-yellow",
  },
  {
    icon: Target,
    label: "Our Mission",
    text: "Be the most trusted community for HR professionals and companies — bridging knowledge with practice, talent with opportunity.",
    fill: "bg-yellow border-ink",
    iconFill: "bg-ink text-yellow",
  },
  {
    icon: Flag,
    label: "Our Goal",
    text: "To be the first choice for HRs and companies — connecting people with a powerful, supportive network.",
    fill: "bg-ink border-ink text-white",
    iconFill: "bg-yellow text-ink",
  },
];

export function MvgSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="grid divide-y-[3px] divide-ink overflow-hidden border-[3px] border-ink shadow-[7px_7px_0_#0a0a0a] md:grid-cols-3 md:divide-x-[3px] md:divide-y-0">
            {items.map((it) => (
              <div key={it.label} className={`flex flex-col gap-4 p-8 lg:p-10 ${it.fill}`}>
                <div className={`grid size-12 place-items-center ${it.iconFill}`}>
                  <it.icon className="size-6" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">{it.label}</h3>
                <p className="text-sm font-medium leading-relaxed opacity-70">{it.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
