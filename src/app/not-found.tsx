import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-paper px-6 py-16 text-center">
      <div className="relative flex flex-col items-center">
        <Logo />

        <span
          className="mt-10 inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_#0a0a0a]"
          style={{ transform: "rotate(-3deg)" }}
        >
          Error 404
        </span>

        <p className="mt-7 select-none text-[7rem] font-black leading-[0.85] tracking-[-0.05em] text-ink sm:text-[11rem]">
          4
          <span className="mx-1 inline-grid size-[0.78em] -translate-y-2 place-items-center border-[5px] border-ink bg-red align-middle text-paper shadow-[8px_8px_0_#0a0a0a] sm:mx-2">
            0
          </span>
          4
        </p>

        <h1 className="mt-8 text-2xl font-black uppercase tracking-[-0.025em] text-foreground sm:text-4xl">
          This page wandered off.
        </h1>
        <p className="mt-3 max-w-md text-pretty text-base font-medium leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist — but the community is right where you left it.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
