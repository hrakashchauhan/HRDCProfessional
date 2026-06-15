import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/marketing/section-heading";
import { getTestimonials } from "@/lib/data";

const spotlightFills = [
  "bg-paper",
  "bg-yellow",
  "bg-teal text-white [&_p]:text-white/80 [&_.meta]:text-white/60",
];

export function Spotlight() {
  const testimonials = getTestimonials();
  return (
    <Section id="spotlight" className="bg-ink">
      <Container>
        <SectionHeading
          eyebrow="Member spotlight"
          title={
            <span className="text-white">
              Real HRs.{" "}
              <span className="inline-block bg-yellow px-2 text-ink">Real momentum.</span>
            </span>
          }
          description={<span className="text-white/50">The community is the proof. Here&apos;s what membership actually feels like.</span>}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="h-full">
              <div className={`flex h-full flex-col border-[3px] border-white/20 p-6 shadow-[5px_5px_0_rgba(255,255,255,0.1)] ${spotlightFills[i % 3]}`}>
                <span className="text-2xl font-black text-red">&ldquo;</span>
                <p className="mt-2 flex-1 text-pretty text-[15px] font-medium leading-relaxed text-foreground">
                  {t.quote}
                </p>
                <div className="meta mt-6 flex items-center gap-3 border-t-2 border-current/10 pt-5">
                  <div className="grid size-10 shrink-0 place-items-center border-2 border-current/30 bg-current/10 text-xs font-black">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black">{t.name}</p>
                    <p className="meta truncate font-mono text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      {t.role} · {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
