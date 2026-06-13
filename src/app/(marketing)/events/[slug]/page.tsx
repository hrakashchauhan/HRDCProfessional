import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Globe, MapPin, Clock, CalendarDays, ArrowLeft, Lock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllEvents, getEventBySlug } from "@/lib/data";
import { formatEventDate } from "@/lib/format";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return getAllEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return { title: event.title, description: event.about ?? `${event.title} — an HRDC ${event.format} event.` };
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    eventAttendanceMode:
      event.format === "Online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
    location:
      event.format === "Online"
        ? { "@type": "VirtualLocation", url: `${siteConfig.url}/events/${event.slug}` }
        : { "@type": "Place", name: event.city, address: { "@type": "PostalAddress", addressLocality: event.city, addressCountry: "IN" } },
    description: event.about,
    organizer: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Section className="pb-0 pt-10">
        <Container>
          <Link href="/events" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> All events
          </Link>
        </Container>
      </Section>

      <Section className="pt-8">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={event.access === "Premium" ? "coral" : "teal"}>{event.access}</Badge>
                <Badge variant="outline">{event.category}</Badge>
                <Badge variant="outline">{event.format}</Badge>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {event.title}
              </h1>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4" /> {formatEventDate(event.date)}, 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4" /> {event.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  {event.format === "Online" ? <Globe className="size-4" /> : <MapPin className="size-4" />}
                  {event.format === "Online" ? "Online" : event.city}
                </span>
              </div>

              {event.about && <p className="mt-8 text-lg leading-relaxed text-foreground/85">{event.about}</p>}

              {event.agenda && (
                <div className="mt-8">
                  <h2 className="font-display text-xl font-semibold text-foreground">Agenda</h2>
                  <ul className="mt-4 flex flex-col">
                    {event.agenda.map((a, i) => (
                      <li key={i} className="flex gap-5 border-t border-border py-4 first:border-t-0">
                        <span className="w-20 shrink-0 font-display font-semibold text-red">{a.time}</span>
                        <span className="text-foreground/85">{a.item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="font-display text-lg font-semibold text-foreground">Register</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {event.access === "Premium"
                    ? "A premium session. Sign in to register and unlock the replay."
                    : "Free for members. Sign in to register and add it to your calendar."}
                </p>
                <Button asChild variant="accent" size="lg" className="mt-5 w-full">
                  <Link href="/signup">
                    <Lock className="size-4" /> Sign in to register
                  </Link>
                </Button>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Speaker</p>
                  <p className="mt-2 font-medium text-foreground">{event.speaker}</p>
                  <p className="text-sm text-muted-foreground">{event.speakerRole}</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
