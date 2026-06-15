import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-paper">
      <Container className="relative py-14 sm:py-18 lg:py-20">
        <Reveal>
          <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_#0a0a0a]">
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-black leading-[1.0] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        {lede && (
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-pretty text-lg font-medium leading-relaxed text-muted-foreground">
              {lede}
            </p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.15}>
            <div className="mt-8">{children}</div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
