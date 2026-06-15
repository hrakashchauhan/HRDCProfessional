import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/marketing/page-header";
import { ArticleCard } from "@/components/cards/article-card";
import { getAllArticles } from "@/lib/data";
import { formatArticleDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Voice of HR",
  description:
    "Perspectives that shape how HR is practised in India — strategy, wellbeing, recruitment, compensation and career growth, written by the community.",
};

export default function VoicePage() {
  const [featured, ...rest] = getAllArticles();
  return (
    <>
      <PageHeader
        eyebrow="Voice of HR"
        title={
          <>
            Perspectives that shape <span className="mark-yellow">how HR is practised.</span>
          </>
        }
        lede="Honest, useful writing by HR professionals, for HR professionals. Members can publish too — your voice belongs here."
      />

      <Section>
        <Container>
          {/* Featured */}
          <Reveal>
            <Link
              href={`/voice/${featured.slug}`}
              className="group grid items-stretch border-[3px] border-ink bg-card shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none lg:grid-cols-2"
            >
              <div className="relative min-h-56 overflow-hidden border-b-[3px] border-ink bg-cobalt lg:border-b-0 lg:border-r-[3px]">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,var(--red),transparent_62%)] opacity-80"
                />
                <span
                  className="absolute bottom-5 left-5 inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink"
                  style={{ transform: "rotate(-3deg)" }}
                >
                  Featured
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <span className="inline-block w-fit border-2 border-ink bg-teal px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white">
                  {featured.category}
                </span>
                <h2 className="mt-4 text-balance text-2xl font-black uppercase leading-[1.05] tracking-[-0.025em] text-foreground transition-colors group-hover:text-red sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 line-clamp-2 text-base font-medium leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t-[2px] border-ink/15 pt-5 font-mono text-[11px] font-bold text-muted-foreground">
                  <span className="text-foreground">{featured.author}</span>
                  <span aria-hidden>/</span>
                  <span>{formatArticleDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {featured.readMins}m
                  </span>
                  <ArrowRight className="ml-auto size-5 text-red transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Grid */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 0.06} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
