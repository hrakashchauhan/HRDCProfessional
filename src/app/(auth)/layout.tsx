import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ToastProvider } from "@/components/ui/toast";

const proof = [
  "3,20,000+ HR professionals",
  "Verified HR-only jobs",
  "Free webinars & meetups",
  "Mentorship from senior HRs",
];

const fills = ["bg-yellow", "bg-teal", "bg-red", "bg-cobalt"] as const;

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden border-r-[3px] border-ink bg-ink p-10 text-cream lg:flex lg:flex-col lg:justify-between">
        {/* Collage stickers */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div
            className="absolute -right-10 top-24 size-44 border-[3px] border-cream bg-red"
            style={{ transform: "rotate(-8deg)" }}
          />
          <div
            className="absolute -left-12 bottom-32 size-32 border-[3px] border-cream bg-cobalt"
            style={{ transform: "rotate(6deg)" }}
          />
          <div className="absolute right-16 bottom-16 size-20 border-[3px] border-cream bg-yellow" />
        </div>

        <div className="relative">
          <Link
            href="/"
            aria-label="HRDC Professional home"
            className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
          >
            <span className="relative grid size-9 place-items-center border-[3px] border-cream bg-ink text-yellow shadow-[3px_3px_0_#e40303]">
              <span className="text-base font-black leading-none text-yellow">★</span>
            </span>
            <span className="text-lg font-black tracking-tight text-cream">
              HRDC<span className="text-red">*</span>
            </span>
          </Link>
        </div>

        <div className="relative">
          <span className="inline-block border-[3px] border-cream bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_#e40303]">
            By HRs, for HRs
          </span>
          <p className="mt-6 text-5xl font-black uppercase leading-[0.95] tracking-[-0.025em] text-cream">
            Your work holds companies together.{" "}
            <span className="mark-yellow bg-yellow px-1 text-ink">We&apos;ve got you.</span>
          </p>
          <ul className="mt-9 flex flex-col gap-3">
            {proof.map((p, i) => (
              <li key={p} className="flex items-center gap-3 font-medium text-cream/90">
                <span
                  className={`grid size-6 shrink-0 place-items-center border-2 border-cream ${fills[i % fills.length]} font-mono text-[11px] font-black text-ink`}
                >
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-cream/60">
          India&apos;s largest HR community
        </p>
      </aside>

      {/* Form area */}
      <main className="flex flex-col items-center justify-center bg-paper px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </main>
    </div>
    </ToastProvider>
  );
}
