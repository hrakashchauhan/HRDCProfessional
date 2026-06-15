import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-paper">
      <Container className="relative py-14 lg:py-20">
        {/* Kicker stamp */}
        <Reveal>
          <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_#0a0a0a]">
            ★ India&apos;s HR Community · Est. 2018
          </span>
        </Reveal>

        <div className="mt-6 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left — headline */}
          <div className="lg:col-span-7">
            <Reveal delay={0.04}>
              <h1 className="text-[2.8rem] font-black leading-[0.96] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[5rem]">
                CONNECTING HRs.{" "}
                <br />
                <span className="inline-block bg-red px-3 text-white">
                  EMPOWERING
                </span>{" "}
                <br />
                PROFESSIONALS.
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-lg text-pretty text-lg font-medium leading-relaxed text-foreground/75">
                Grow your influence. Expand your network. Unlock new
                opportunities — in India&apos;s largest community{" "}
                <mark className="mark-yellow bg-transparent font-bold text-ink">
                  built by HRs, for HRs.
                </mark>
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="xl"
                  className="rounded-sm border-[3px] border-ink bg-red text-white font-black shadow-[5px_5px_0_#0a0a0a] transition-all hover:bg-red hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
                >
                  <Link href="/signup">
                    Join Free ✦ <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="rounded-sm border-[3px] border-ink font-bold shadow-[5px_5px_0_#0a0a0a] transition-all hover:bg-yellow hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
                >
                  <Link href="/community">Explore the community</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-5 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-foreground/50">
                ✓ Free forever · ✓ No credit card · ✓ 3,20,000+ members
              </p>
            </Reveal>
          </div>

          {/* Right — collage stat board */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                {/* Main stat box */}
                <div className="relative border-[3px] border-ink bg-ink p-7 shadow-[7px_7px_0_#e40303] sm:p-9">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-yellow/70">
                    The Community
                  </span>
                  <p className="mt-3 text-[3.8rem] font-black leading-none tracking-tight text-yellow sm:text-[4.6rem]">
                    <Counter value={320000} suffix="+" />
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-white/70">
                    HR professionals across India — growing every day.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-0 border-t-[2px] border-white/20 pt-5">
                    {[
                      { v: "8+", l: "Years" },
                      { v: "25+", l: "Cities" },
                      { v: "1,200+", l: "Jobs" },
                    ].map((s, i) => (
                      <div key={s.l} className={i > 0 ? "border-l-[2px] border-white/20 pl-4" : ""}>
                        <p className="text-2xl font-black text-white leading-none">{s.v}</p>
                        <p className="mt-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white/50">{s.l}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sticker 1 — rotated yellow — verified jobs */}
                <div
                  className="absolute -left-6 -top-6 hidden border-[3px] border-ink bg-yellow px-4 py-3 shadow-[5px_5px_0_#0a0a0a] sm:block"
                  style={{ transform: "rotate(-5deg)", "--rot": "-5deg" } as React.CSSProperties}
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
                    Verified HR Roles
                  </p>
                  <p className="mt-0.5 text-xl font-black text-ink">1,200+</p>
                </div>

                {/* Sticker 2 — rotated teal — meetups */}
                <div
                  className="absolute -bottom-5 -right-5 hidden border-[3px] border-ink bg-teal px-4 py-3 shadow-[5px_5px_0_#0a0a0a] sm:block"
                  style={{ transform: "rotate(4deg)", "--rot": "4deg" } as React.CSSProperties}
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wide text-white">
                    Meetups near you
                  </p>
                  <p className="mt-0.5 text-xl font-black text-white">25+ Cities</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
