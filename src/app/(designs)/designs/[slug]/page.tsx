import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { components } from "@/components/designs/registry";
import { designList, getMeta } from "@/components/designs/list";

export function generateStaticParams() {
  return designList.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = getMeta(slug);
  return { title: meta ? `${meta.num} · ${meta.name} — HRDC Design Lab` : "Design", robots: { index: false } };
}

export default async function DesignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const Design = components[slug];
  if (!Design) notFound();
  return <Design />;
}
