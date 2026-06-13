import { Quote } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/marketing/section-heading";
import { getTestimonials } from "@/lib/data";

export function Spotlight() {
  const testimonials = getTestimonials();
  return (
    <Section id="spotlight">
      <Container>
        <SectionHeading
          eyebrow="Member spotlight"
          title="Real HRs. Real momentum."
          description="The community is the proof. Here's what membership actually feels like."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="h-full">
              <Card className="h-full gap-0 p-7">
                <Quote className="size-7 text-accent/70" aria-hidden />
                <p className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <Avatar>
                    <AvatarFallback>{t.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {t.role} · {t.location}
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
