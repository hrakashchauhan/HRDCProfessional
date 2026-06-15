import { AppPageHeader } from "@/components/app/app-page-header";
import { ContentClient, type AdminEventRow, type AdminArticleRow } from "@/components/admin/content-client";
import { getAllEvents, getAllArticles } from "@/lib/data";

export default async function AdminContentPage() {
  const events: AdminEventRow[] = getAllEvents().map((e) => ({
    id: e.slug,
    title: e.title,
    date: e.date,
    format: e.format,
    access: e.access,
    speaker: e.speaker,
    category: e.category,
  }));

  const articles: AdminArticleRow[] = getAllArticles().map((a) => ({
    id: a.slug,
    title: a.title,
    author: a.author,
    category: a.category,
    date: a.date,
    readMins: a.readMins,
  }));

  return (
    <div className="mx-auto max-w-6xl">
      <AppPageHeader
        eyebrow="Admin · Editorial"
        title="Content"
        description="Curate events and articles — feature the best, unpublish the rest."
      />
      <ContentClient events={events} articles={articles} />
    </div>
  );
}
