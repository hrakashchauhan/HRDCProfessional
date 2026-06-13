import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Spark } from "@/components/brand/spark";

export function CtaBand() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-cream shadow-lift sm:px-12 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -right-16 -top-20 size-72 rounded-full bg-red/40 blur-3xl" />
              <div className="absolute inset-0 bg-hatch opacity-[0.18]" />
            </div>
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Spark className="size-7 text-red-bright" />
                <h2 className="mt-5 text-balance font-display text-3xl font-medium leading-[1.08] tracking-tight text-cream sm:text-5xl">
                  This is your community. Your career.{" "}
                  <span className="italic text-red-bright">Your people.</span>
                </h2>
                <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-cream/70">
                  Join 3,20,000+ HR professionals already building their network, their voice, and their next
                  opportunity.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
                <Button asChild variant="accent" size="xl">
                  <Link href="/signup">
                    Join the movement — free <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="border-cream/30 bg-cream/5 text-cream hover:bg-cream/15 hover:border-cream/50"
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
