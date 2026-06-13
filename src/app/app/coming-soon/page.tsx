import type { Metadata } from "next";
import Link from "next/link";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spark } from "@/components/brand/spark";

export const metadata: Metadata = { title: "Coming soon" };

const next = ["Events & registrations", "Mentorship matching", "Resource library", "Member spotlight", "Groups", "Direct messages", "Settings & 2FA"];

export default function ComingSoonPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center py-16 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-red">
        <Rocket className="size-7" />
      </span>
      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground">This part is coming next</h1>
      <p className="mt-3 text-muted-foreground">
        The core community — dashboard, feed, jobs and profiles — is live. These sections are next in the build:
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {next.map((n) => (
          <li key={n} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
            <Spark className="size-3 text-red" /> {n}
          </li>
        ))}
      </ul>
      <Button asChild variant="accent" size="lg" className="mt-8">
        <Link href="/app">Back to dashboard</Link>
      </Button>
    </div>
  );
}
