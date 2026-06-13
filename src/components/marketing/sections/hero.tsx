import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { Spark } from "@/components/brand/spark";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-ivory bg-hatch">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-0 size-[36rem] rounded-full bg-red/5 blur-3xl" />
      <Container className="relative grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        {/* Left — editorial headline */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">
                <Spark className="size-3.5 text-accent" />
                India&apos;s HR community · Est. 2018
              </span>
              <span className="h-px flex-1 bg-ink/15" />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-[2.75rem] font-medium leading-[1.02] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-[4.25rem]">
              Connecting HRs.
              <br />
              Empowering{" "}
              <span className="red-accent font-semibold">Professionals.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Grow your influence. Expand your network. Unlock new opportunities — in India&apos;s largest community{" "}
              <span className="mark-red font-medium text-foreground">built by HRs, for HRs.</span>
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="accent" size="xl">
                <Link href="/signup">
                  Join Free <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link href="/community">Explore the community</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Free forever</span> for HR professionals · No credit card ·
              Join 3,20,000+ members
            </p>
          </Reveal>
        </div>

        {/* Right — bold red stat panel with floating product cards */}
        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <div className="relative">
              {/* Red panel */}
              <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-cream shadow-lift sm:p-10">
                <div aria-hidden className="absolute inset-0 bg-hatch opacity-[0.15]" />
                <Spark className="absolute right-6 top-6 size-6 text-cream/40" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">The community</p>
                <p className="mt-4 font-display text-6xl font-semibold leading-none tracking-tight sm:text-7xl">
                  <Counter value={320000} suffix="+" />
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-cream/80">
                  HR professionals — and growing every single day across India.
                </p>
                <div className="mt-7 grid grid-cols-3 gap-3 border-t border-cream/20 pt-6">
                  {[
                    { v: "8+", l: "Years" },
                    { v: "25+", l: "Cities" },
                    { v: "1,200+", l: "Jobs" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-display text-2xl font-semibold leading-none">{s.v}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-wide text-cream/60">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating verified-job mini card */}
              <div className="absolute -left-5 -top-5 hidden rotate-[-4deg] sm:block">
                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-lift">
                  <div className="grid size-8 place-items-center rounded-lg bg-tag-teal text-tag-teal-foreground">
                    <BadgeCheck className="size-4" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold text-foreground">Verified HR roles</p>
                    <p className="text-[11px] text-muted-foreground">Updated daily</p>
                  </div>
                </div>
              </div>

              {/* Floating event mini card */}
              <div className="absolute -bottom-6 -right-4 hidden rotate-[5deg] sm:block">
                <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-lift">
                  <div className="grid size-8 place-items-center rounded-lg bg-ink text-cream">
                    <CalendarDays className="size-4" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold text-foreground">Meetups near you</p>
                    <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPin className="size-3" /> 25+ cities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
