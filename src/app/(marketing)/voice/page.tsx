import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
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
            Perspectives that shape <span className="red-accent font-semibold">how HR is practised.</span>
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
              className="group grid items-stretch overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:shadow-lift lg:grid-cols-2"
            >
              <div className="relative min-h-56 overflow-hidden bg-ink">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,var(--red),transparent_60%)] opacity-70" />
                <div aria-hidden className="absolute inset-0 bg-hatch opacity-20" />
                <div className="absolute bottom-5 left-5">
                  <Badge variant="coral">Featured</Badge>
                </div>
              </div>
              <div className="flex flex-col justify-center p-8">
                <Badge variant="default" className="w-fit">{featured.category}</Badge>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground transition-colors group-hover:text-red-deep sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 line-clamp-2 text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{featured.author}</span>
                  <span aria-hidden>·</span>
                  <span>{formatArticleDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {featured.readMins}m
                  </span>
                  <ArrowRight className="ml-auto size-4 text-red transition-transform group-hover:translate-x-0.5" />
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
