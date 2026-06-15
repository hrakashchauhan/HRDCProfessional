import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative border-[3px] border-ink bg-ink px-6 py-16 shadow-[8px_8px_0_#e40303] sm:px-12 sm:py-20">
            {/* Yellow accent corner stamp */}
            <div
              className="absolute right-6 top-6 border-[3px] border-yellow bg-yellow px-4 py-2 font-mono text-[11px] font-black uppercase tracking-[0.14em] text-ink sm:right-10 sm:top-10"
              style={{ transform: "rotate(3deg)" }}
            >
              ★ Join Free
            </div>

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-yellow/60">
                  This is your community
                </span>
                <h2 className="mt-4 text-balance text-3xl font-black uppercase leading-[1.02] tracking-[-0.025em] text-white sm:text-5xl">
                  Your career.{" "}
                  <span className="text-yellow">Your people.</span>{" "}
                  Your movement.
                </h2>
                <p className="mt-5 max-w-xl text-pretty text-lg font-medium leading-relaxed text-white/60">
                  Join 3,20,000+ HR professionals already building their network, their voice, and their next
                  opportunity.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
                <Button
                  asChild
                  size="xl"
                  className="rounded-sm border-[3px] border-yellow bg-yellow text-ink font-black shadow-[5px_5px_0_#ffe600] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all hover:bg-yellow"
                >
                  <Link href="/signup">
                    Join the movement — free <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="rounded-sm border-[3px] border-white/30 bg-transparent text-white font-bold hover:bg-white/10 hover:border-white/60"
                >
                  <Link href="/community">Explore the community</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
