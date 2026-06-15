import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const realities = [
  { n: "01", title: "The late nights", text: "Closing offers, calming escalations, and the work that never makes the deck.", fill: "bg-yellow" },
  { n: "02", title: "The policies drafted", text: "The frameworks, the fairness, the careful words that hold a company together.", fill: "bg-teal text-white" },
  { n: "03", title: "The culture shaped", text: "The quiet care behind every team that actually wants to show up.", fill: "bg-red text-white" },
];

export function Empathy() {
  return (
    <Section className="bg-cream">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-block border-[3px] border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">
              Built by HRs, for HRs
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-3xl font-black leading-[1.02] tracking-[-0.025em] text-ink sm:text-5xl">
              WE RECOGNIZE THE{" "}
              <span className="inline-block bg-ink px-2 text-yellow">
                REAL WORK
              </span>{" "}
              BEHIND HR.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-pretty text-lg font-medium leading-relaxed text-ink/70">
              HR is the most human job in any company — and often the most invisible.
              HRDC exists because that work deserves a community that actually sees it.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {realities.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.07}>
              <div className={`border-[3px] border-ink p-6 shadow-[5px_5px_0_#0a0a0a] ${r.fill}`}>
                <span className="font-mono text-3xl font-black">{r.n}</span>
                <h3 className="mt-3 text-lg font-black uppercase tracking-tight">{r.title}</h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed opacity-75">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <figure className="mt-14 border-l-[6px] border-ink pl-6 sm:pl-8">
            <blockquote className="max-w-3xl text-2xl font-black uppercase leading-snug tracking-tight text-ink sm:text-[2rem]">
              &ldquo;We recognize your reality, respect your role, and reinforce your growth.&rdquo;
            </blockquote>
          </figure>
        </Reveal>
      </Container>
    </Section>
  );
}
