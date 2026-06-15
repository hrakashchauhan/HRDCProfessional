import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui/container";
import { Prose } from "@/components/ui/prose";
import { PageHeader } from "@/components/marketing/page-header";
import { policyNav } from "@/config/site";
import { getPolicy, getPolicySlugs } from "@/lib/data";
import { formatArticleDate } from "@/lib/format";

export function generateStaticParams() {
  return getPolicySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getPolicy(slug);
  if (!doc) return { title: "Policy not found" };
  return { title: doc.title, description: doc.summary };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getPolicy(slug);
  if (!doc) notFound();

  return (
    <>
      <PageHeader eyebrow="HRDC Policies" title={doc.title} lede={doc.summary} />
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Policy nav */}
            <aside className="lg:col-span-3">
              <div className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] lg:sticky lg:top-24">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  All policies
                </p>
                <ul className="mt-4 flex flex-col gap-1.5">
                  {policyNav.map((p) => {
                    const active = p.href === `/policies/${doc.slug}`;
                    return (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          aria-current={active ? "page" : undefined}
                          className={`block border-2 px-3 py-2 text-sm font-bold transition-colors ${
                            active
                              ? "border-ink bg-yellow text-ink"
                              : "border-transparent text-muted-foreground hover:border-ink hover:bg-paper hover:text-foreground"
                          }`}
                        >
                          {p.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Content */}
            <div className="lg:col-span-9">
              <div className="border-[3px] border-ink bg-card p-7 shadow-[5px_5px_0_#0a0a0a] sm:p-9">
                <span className="inline-block border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  Last updated {formatArticleDate(doc.updated)}
                </span>
                <Prose className="mt-7">
                  {doc.sections.map((s) => (
                    <Fragment key={s.heading}>
                      <h2>{s.heading}</h2>
                      {s.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </Fragment>
                  ))}
                </Prose>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
