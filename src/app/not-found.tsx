import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { Spark } from "@/components/brand/spark";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-ivory bg-hatch px-6 text-center">
      <div aria-hidden className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-red/5 blur-3xl" />
      <div className="relative flex flex-col items-center">
        <Logo />
        <Spark className="mt-12 size-8 text-red animate-float" />
        <p className="mt-6 font-display text-7xl font-semibold tracking-tight text-foreground sm:text-8xl">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-foreground">This page wandered off.</h1>
        <p className="mt-2 max-w-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist — but the community is right where you left it.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="accent" size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/jobs">Browse jobs</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
