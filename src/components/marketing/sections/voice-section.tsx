import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ArticleCard } from "@/components/cards/article-card";
import { getLatestArticles } from "@/lib/data";

export function VoiceSection() {
  const articles = getLatestArticles(3);
  return (
    <Section className="bg-paper">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="flex flex-col gap-4">
            <span className="inline-block border-[3px] border-ink bg-cobalt px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              Voice of HR
            </span>
            <h2 className="max-w-xl text-balance text-[2rem] font-black leading-[1.02] tracking-[-0.025em] text-ink sm:text-[2.75rem]">
              PERSPECTIVES THAT{" "}
              <span className="inline-block bg-ink px-2 text-yellow">SHAPE</span>{" "}
              HOW HR IS PRACTISED.
            </h2>
          </Reveal>
          <Reveal>
            <Link
              href="/voice"
              className="inline-flex shrink-0 items-center gap-2 border-[3px] border-ink bg-paper px-5 py-3 font-bold shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
            >
              Read the latest <ArrowRight className="size-4" />
            </Link>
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
