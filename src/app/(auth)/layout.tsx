import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Spark } from "@/components/brand/spark";

const proof = [
  "3,20,000+ HR professionals",
  "Verified HR-only jobs",
  "Free webinars & meetups",
  "Mentorship from senior HRs",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-ink p-10 text-cream lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-20 size-80 rounded-full bg-red/40 blur-3xl" />
          <div className="absolute inset-0 bg-hatch opacity-[0.18]" />
        </div>
        <div className="relative">
          <Link href="/" aria-label="HRDC Professional home" className="inline-flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-md bg-primary">
              <Spark className="size-5 text-cream" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-cream">HRDC Professional</span>
          </Link>
        </div>
        <div className="relative">
          <p className="font-display text-3xl font-medium leading-snug">
            Your work holds companies together. <span className="italic text-red-bright">We&apos;ve got you.</span>
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-3 text-cream/80">
                <Spark className="size-3.5 shrink-0 text-red-bright" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-cream/50">India&apos;s largest HR community · by HRs, for HRs.</p>
      </aside>

      {/* Form area */}
      <main className="flex flex-col items-center justify-center bg-background px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
