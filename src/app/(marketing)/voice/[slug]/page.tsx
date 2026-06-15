import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Prose } from "@/components/ui/prose";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleCard } from "@/components/cards/article-card";
import { getAllArticles, getArticleBySlug } from "@/lib/data";
import { formatArticleDate } from "@/lib/format";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { type: "article", title: article.title, description: article.excerpt },
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getAllArticles().filter((a) => a.slug !== article.slug).slice(0, 3);
  const initials = article.author.split(" ").map((w) => w[0]).join("").slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/voice/${article.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Section className="pb-0 pt-10">
        <Container className="max-w-3xl">
          <Link
            href="/voice"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground hover:text-red"
          >
            <ArrowLeft className="size-4" /> Voice of HR
          </Link>
        </Container>
      </Section>

      <Section className="pt-8">
        <Container className="max-w-3xl">
          <span className="inline-block border-2 border-ink bg-cobalt px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-white">
            {article.category}
          </span>
          <h1 className="mt-5 text-balance text-3xl font-black uppercase leading-[1.0] tracking-[-0.025em] text-foreground sm:text-[2.75rem]">
            {article.title}
          </h1>
          <p className="mt-5 border-l-[5px] border-red pl-5 text-lg font-medium leading-relaxed text-foreground/85">
            {article.excerpt}
          </p>

          <div className="mt-8 flex items-center gap-3 border-y-[3px] border-ink py-5">
            <div className="grid size-11 place-items-center border-[3px] border-ink bg-yellow text-sm font-black text-ink">
              {initials}
            </div>
            <div className="flex-1">
              <p className="text-sm font-black text-foreground">{article.author}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{article.authorRole}</p>
            </div>
            <div className="text-right font-mono text-[11px] font-bold text-muted-foreground">
              <p>{formatArticleDate(article.date)}</p>
              <p className="mt-0.5 inline-flex items-center gap-1">
                <Clock className="size-3" /> {article.readMins} min read
              </p>
            </div>
          </div>

          <Prose className="mt-8">
            {article.body?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </Prose>

          <div className="mt-12 border-[3px] border-ink bg-yellow p-7 text-center shadow-[5px_5px_0_#0a0a0a]">
            <p className="text-xl font-black uppercase tracking-[-0.01em] text-ink">Have something to say?</p>
            <p className="mt-2 text-sm font-medium text-ink/75">
              Members can publish their own Voice of HR posts.
            </p>
            <Button asChild variant="default" size="lg" className="mt-5">
              <Link href="/signup">Join &amp; publish free</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="text-2xl font-black uppercase tracking-[-0.01em] text-foreground">More from Voice of HR</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
