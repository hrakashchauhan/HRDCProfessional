import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Spark } from "@/components/brand/spark";
import { ArticleCard } from "@/components/cards/article-card";
import { getLatestArticles } from "@/lib/data";

export function VoiceSection() {
  const articles = getLatestArticles(3);
  return (
    <Section className="bg-card">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">
              <Spark className="size-3.5 text-accent" /> Voice of HR
            </span>
            <h2 className="max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-[2.75rem]">
              Perspectives that shape how HR is practised
            </h2>
          </Reveal>
          <Reveal>
            <Button asChild variant="outline" size="lg" className="shrink-0">
              <Link href="/voice">
                Read the latest <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.06} className="h-full">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
