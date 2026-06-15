import type { Metadata } from "next";
import { EventsAppClient } from "@/components/app/events-app-client";
import { getAllEvents, getRegisteredEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Events" };

export default async function AppEventsPage() {
  const events = getAllEvents();
  const registeredSlugs = getRegisteredEvents().map((e) => e.slug);

  return <EventsAppClient events={events} registeredSlugs={registeredSlugs} />;
}
