import type { Metadata } from "next";
import {
  getAllJobs,
  getAllEvents,
  getAllArticles,
  getUsers,
  getGroups,
  getResources,
} from "@/lib/data";
import { SearchClient, type SearchResults } from "@/components/app/search-client";

export const metadata: Metadata = { title: "Search" };

function matches(haystacks: (string | undefined)[], q: string) {
  return haystacks.some((h) => (h ?? "").toLowerCase().includes(q));
}

export default async function AppSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.q) ? sp.q[0] : sp.q;
  const query = (raw ?? "").trim();
  const q = query.toLowerCase();

  // Empty query → render the prompt state, skip the (pointless) matching pass.
  const results: SearchResults = q
    ? {
        jobs: getAllJobs()
          .filter((j) => matches([j.title, j.company, j.location, j.summary, ...j.tags], q))
          .map((j) => ({
            id: j.slug,
            title: j.title,
            meta: `${j.company} · ${j.location}`,
            href: `/jobs/${j.slug}`,
          })),
        events: getAllEvents()
          .filter((e) => matches([e.title, e.speaker, e.category, e.city, e.about], q))
          .map((e) => ({
            id: e.slug,
            title: e.title,
            meta: `${e.format} · ${e.speaker}`,
            href: `/events/${e.slug}`,
          })),
        articles: getAllArticles()
          .filter((a) => matches([a.title, a.excerpt, a.author, a.category], q))
          .map((a) => ({
            id: a.slug,
            title: a.title,
            meta: `${a.category} · ${a.author}`,
            href: `/voice/${a.slug}`,
          })),
        people: getUsers()
          .filter((u) => matches([u.name, u.handle, u.headline, u.location, u.about], q))
          .map((u) => ({
            id: u.id,
            title: u.name,
            meta: `@${u.handle} · ${u.headline}`,
            href: `/app/profile/${u.handle}`,
          })),
        groups: getGroups()
          .filter((g) => matches([g.name, g.domain, g.description], q))
          .map((g) => ({
            id: g.id,
            title: g.name,
            meta: `${g.domain} · ${g.members.toLocaleString("en-IN")} members`,
            href: `/app/groups`,
          })),
        resources: getResources()
          .filter((r) => matches([r.title, r.description, r.category, r.type], q))
          .map((r) => ({
            id: r.id,
            title: r.title,
            meta: `${r.type} · ${r.category}`,
            href: `/app/resources`,
          })),
      }
    : { jobs: [], events: [], articles: [], people: [], groups: [], resources: [] };

  return <SearchClient query={query} results={results} />;
}
