import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Globe, MapPin, Clock, CalendarDays, ArrowLeft, Lock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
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

const metaChip = "border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink";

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

  const isPremium = event.access === "Premium";

  return (
    <>
      <JsonLd data={schema} />
      <Section className="pb-0 pt-10">
        <Container>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground hover:text-red"
          >
            <ArrowLeft className="size-4" /> All events
          </Link>
        </Container>
      </Section>

      <Section className="pt-8">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`border-2 border-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] ${
                    isPremium ? "bg-ink text-yellow" : "bg-teal text-white"
                  }`}
                >
                  {event.access}
                </span>
                <span className={metaChip}>{event.category}</span>
                <span className={metaChip}>{event.format}</span>
              </div>
              <h1 className="mt-4 text-3xl font-black uppercase leading-[1.0] tracking-[-0.025em] text-foreground sm:text-4xl">
                {event.title}
              </h1>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground">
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

              {event.about && (
                <p className="mt-8 border-l-[5px] border-red pl-5 text-lg font-medium leading-relaxed text-foreground/85">
                  {event.about}
                </p>
              )}

              {event.agenda && (
                <div className="mt-10">
                  <h2 className="text-xl font-black uppercase tracking-[-0.01em] text-foreground">Agenda</h2>
                  <ul className="mt-4 flex flex-col border-[3px] border-ink bg-card shadow-[5px_5px_0_#0a0a0a]">
                    {event.agenda.map((a, i) => (
                      <li key={i} className="flex gap-5 border-t-[3px] border-ink p-4 first:border-t-0">
                        <span className="w-20 shrink-0 font-mono text-sm font-bold text-red">{a.time}</span>
                        <span className="font-medium text-foreground/85">{a.item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 border-[3px] border-ink bg-card p-6 shadow-[5px_5px_0_#0a0a0a]">
                <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                  Register
                </span>
                <p className="mt-4 text-sm font-medium leading-relaxed text-muted-foreground">
                  {isPremium
                    ? "A premium session. Sign in to register and unlock the replay."
                    : "Free for members. Sign in to register and add it to your calendar."}
                </p>
                <Button asChild variant="accent" size="lg" className="mt-5 w-full">
                  <Link href="/signup">
                    <Lock className="size-4" /> Sign in to register
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="mt-3 w-full">
                  <Link href="/events">Browse more events</Link>
                </Button>
                <div className="mt-6 border-t-[3px] border-ink pt-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Speaker</p>
                  <p className="mt-2 font-black text-foreground">{event.speaker}</p>
                  <p className="text-sm font-medium text-muted-foreground">{event.speakerRole}</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
