"use client";

import { useState } from "react";
import { CalendarDays, FileText, Star, Eye, EyeOff, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export type AdminEventRow = {
  id: string; // slug
  title: string;
  date: string;
  format: string;
  access: string;
  speaker: string;
  category: string;
};

export type AdminArticleRow = {
  id: string; // slug
  title: string;
  author: string;
  category: string;
  date: string;
  readMins: number;
};

function fmtDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function EventsTable({ events }: { events: AdminEventRow[] }) {
  const { toast } = useToast();
  const [featured, setFeatured] = useState<Record<string, boolean>>(() => Object.fromEntries(events.map((e) => [e.id, false])));
  const [published, setPublished] = useState<Record<string, boolean>>(() => Object.fromEntries(events.map((e) => [e.id, true])));

  function toggleFeature(id: string, title: string) {
    setFeatured((prev) => {
      const next = !prev[id];
      toast(next ? `Featured “${title}”` : `Unfeatured “${title}”`, next ? "success" : "info");
      return { ...prev, [id]: next };
    });
  }
  function togglePublish(id: string, title: string) {
    setPublished((prev) => {
      const next = !prev[id];
      toast(next ? `Published “${title}”` : `Unpublished “${title}”`, next ? "success" : "error");
      return { ...prev, [id]: next };
    });
  }

  return (
    <div className="overflow-x-auto border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]">
      <table className="w-full min-w-[840px] border-collapse text-left">
        <thead>
          <tr className="border-b-[3px] border-ink bg-ink text-paper">
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Event</th>
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">When</th>
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Status</th>
            <th scope="col" className="px-4 py-3 text-right font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e, i) => {
            const isFeatured = featured[e.id];
            const isPublished = published[e.id];
            return (
              <tr key={e.id} className={`border-b-[2.5px] border-ink last:border-b-0 ${i % 2 ? "bg-paper" : "bg-card"}`}>
                <td className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center border-2 border-ink bg-teal text-white">
                      <CalendarDays className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-black text-foreground">{e.title}</span>
                      <span className="mt-0.5 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                        <MapPin className="size-3" aria-hidden /> {e.format} · {e.access} · {e.category}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono text-[11px] font-bold text-foreground">{fmtDate(e.date)}</span>
                  <span className="block font-mono text-[10px] text-muted-foreground">{e.speaker}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    <span className={`inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${isPublished ? "bg-teal text-white" : "bg-paper text-ink"}`}>
                      {isPublished ? "Live" : "Hidden"}
                    </span>
                    {isFeatured && (
                      <span className="inline-block border-2 border-ink bg-yellow px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
                        Featured
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant={isFeatured ? "default" : "secondary"} onClick={() => toggleFeature(e.id, e.title)} aria-label={isFeatured ? `Unfeature ${e.title}` : `Feature ${e.title}`}>
                      <Star className="size-4" /> {isFeatured ? "Unfeature" : "Feature"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => togglePublish(e.id, e.title)} aria-label={isPublished ? `Unpublish ${e.title}` : `Publish ${e.title}`}>
                      {isPublished ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {isPublished ? "Unpublish" : "Publish"}
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ArticlesTable({ articles }: { articles: AdminArticleRow[] }) {
  const { toast } = useToast();
  const [featured, setFeatured] = useState<Record<string, boolean>>(() => Object.fromEntries(articles.map((a) => [a.id, false])));
  const [published, setPublished] = useState<Record<string, boolean>>(() => Object.fromEntries(articles.map((a) => [a.id, true])));

  function toggleFeature(id: string, title: string) {
    setFeatured((prev) => {
      const next = !prev[id];
      toast(next ? `Featured “${title}”` : `Unfeatured “${title}”`, next ? "success" : "info");
      return { ...prev, [id]: next };
    });
  }
  function togglePublish(id: string, title: string) {
    setPublished((prev) => {
      const next = !prev[id];
      toast(next ? `Published “${title}”` : `Unpublished “${title}”`, next ? "success" : "error");
      return { ...prev, [id]: next };
    });
  }

  return (
    <div className="overflow-x-auto border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]">
      <table className="w-full min-w-[840px] border-collapse text-left">
        <thead>
          <tr className="border-b-[3px] border-ink bg-ink text-paper">
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Article</th>
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Published</th>
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Status</th>
            <th scope="col" className="px-4 py-3 text-right font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((a, i) => {
            const isFeatured = featured[a.id];
            const isPublished = published[a.id];
            return (
              <tr key={a.id} className={`border-b-[2.5px] border-ink last:border-b-0 ${i % 2 ? "bg-paper" : "bg-card"}`}>
                <td className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center border-2 border-ink bg-cobalt text-white">
                      <FileText className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-black text-foreground">{a.title}</span>
                      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                        {a.category} · {a.readMins} min read
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono text-[11px] font-bold text-foreground">{fmtDate(a.date)}</span>
                  <span className="block font-mono text-[10px] text-muted-foreground">{a.author}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    <span className={`inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${isPublished ? "bg-teal text-white" : "bg-paper text-ink"}`}>
                      {isPublished ? "Live" : "Draft"}
                    </span>
                    {isFeatured && (
                      <span className="inline-block border-2 border-ink bg-yellow px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
                        Featured
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant={isFeatured ? "default" : "secondary"} onClick={() => toggleFeature(a.id, a.title)} aria-label={isFeatured ? `Unfeature ${a.title}` : `Feature ${a.title}`}>
                      <Star className="size-4" /> {isFeatured ? "Unfeature" : "Feature"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => togglePublish(a.id, a.title)} aria-label={isPublished ? `Unpublish ${a.title}` : `Publish ${a.title}`}>
                      {isPublished ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {isPublished ? "Unpublish" : "Publish"}
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function ContentClient({ events, articles }: { events: AdminEventRow[]; articles: AdminArticleRow[] }) {
  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="events-heading">
        <div className="mb-4 flex items-center gap-2 border-b-[3px] border-ink pb-2">
          <CalendarDays className="size-5 text-teal" aria-hidden />
          <h2 id="events-heading" className="text-xl font-black uppercase tracking-[-0.01em]">
            Events
          </h2>
          <span className="ml-auto inline-block border-[3px] border-ink bg-teal px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">
            {events.length} events
          </span>
        </div>
        <EventsTable events={events} />
      </section>

      <section aria-labelledby="articles-heading">
        <div className="mb-4 flex items-center gap-2 border-b-[3px] border-ink pb-2">
          <FileText className="size-5 text-cobalt" aria-hidden />
          <h2 id="articles-heading" className="text-xl font-black uppercase tracking-[-0.01em]">
            Articles
          </h2>
          <span className="ml-auto inline-block border-[3px] border-ink bg-cobalt px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">
            {articles.length} articles
          </span>
        </div>
        <ArticlesTable articles={articles} />
      </section>
    </div>
  );
}
