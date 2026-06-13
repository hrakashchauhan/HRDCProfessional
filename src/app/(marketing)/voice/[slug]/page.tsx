import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
          <Link href="/voice" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Voice of HR
          </Link>
        </Container>
      </Section>

      <Section className="pt-8">
        <Container className="max-w-3xl">
          <Badge variant="default">{article.category}</Badge>
          <h1 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-[2.75rem]">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>

          <div className="mt-7 flex items-center gap-3 border-y border-border py-5">
            <Avatar className="size-11">
              <AvatarFallback>{article.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{article.author}</p>
              <p className="text-xs text-muted-foreground">{article.authorRole}</p>
            </div>
            <div className="text-right text-xs text-muted-foreground">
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

          <div className="mt-12 rounded-2xl border border-border bg-secondary p-6 text-center text-secondary-foreground">
            <p className="font-display text-xl font-semibold text-ink">Have something to say?</p>
            <p className="mt-1.5 text-sm text-ink/70">Members can publish their own Voice of HR posts.</p>
            <Button asChild variant="accent" size="lg" className="mt-4">
              <Link href="/signup">Join & publish free</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <h2 className="font-display text-2xl font-semibold text-foreground">More from Voice of HR</h2>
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
