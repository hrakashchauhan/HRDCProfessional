import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Spark } from "@/components/brand/spark";

const realities = [
  { n: "01", title: "The late nights", text: "Closing offers, calming escalations, and the work that never makes the deck." },
  { n: "02", title: "The policies drafted", text: "The frameworks, the fairness, the careful words that hold a company together." },
  { n: "03", title: "The culture shaped", text: "The quiet care behind every team that actually wants to show up." },
];

export function Empathy() {
  return (
    <Section className="bg-secondary text-secondary-foreground">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">
              <Spark className="size-3.5 text-accent" />
              Built by HRs, for HRs
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">
              We recognize the <span className="red-accent font-semibold">real work</span> behind HR.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink/70">
              HR is the most human job in any company — and often the most invisible. HRDC exists because that work
              deserves a community that actually sees it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-8 sm:grid-cols-3">
          {realities.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.07}>
              <div className="border-t-2 border-ink/80 pt-5">
                <span className="font-display text-3xl font-medium text-red">{r.n}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <figure className="mt-16 border-l-4 border-red pl-6 sm:pl-8">
            <blockquote className="max-w-3xl font-display text-2xl font-medium italic leading-snug text-ink sm:text-[2rem]">
              &ldquo;We recognize your reality, respect your role, and reinforce your growth.&rdquo;
            </blockquote>
          </figure>
        </Reveal>
      </Container>
    </Section>
  );
}
