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
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Policy nav */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">All policies</p>
                <ul className="mt-3 flex flex-col gap-1">
                  {policyNav.map((p) => {
                    const active = p.href === `/policies/${doc.slug}`;
                    return (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          aria-current={active ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                            active ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
              <p className="text-sm text-muted-foreground">Last updated {formatArticleDate(doc.updated)}</p>
              <Prose className="mt-6">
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
        </Container>
      </Section>
    </>
  );
}
