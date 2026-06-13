import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/marketing/page-header";
import { EventsExplorer } from "@/components/marketing/events-explorer";
import { getAllEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events & Webinars",
  description:
    "Free webinars, premium masterclasses and nationwide HR meetups. Learn, network and show up — online and in your city, with HRDC Professional.",
};

export default function EventsPage() {
  const events = getAllEvents();
  return (
    <>
      <PageHeader
        eyebrow="Events, Webinars & Meetups"
        title={
          <>
            Learn, network and <span className="red-accent font-semibold">show up.</span>
          </>
        }
        lede="Free webinars and community meetups, plus premium masterclasses with HR leaders. Online and across 25+ cities — register free as a member."
      >
        <Button asChild variant="accent" size="lg">
          <Link href="/signup">Register free</Link>
        </Button>
      </PageHeader>

      <Section>
        <Container>
          <EventsExplorer events={events} />
        </Container>
      </Section>
    </>
  );
}
