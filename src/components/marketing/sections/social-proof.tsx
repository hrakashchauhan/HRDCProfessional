import { Spark } from "@/components/brand/spark";

const words = [
  "Recruitment",
  "Payroll",
  "Learning & Development",
  "Compliance",
  "HRBP",
  "Operations",
  "Mentorship",
  "Community",
];

/** Bold editorial ticker — ink strip, serif caps, red sparks. */
export function SocialProof() {
  const row = [...words, ...words];
  return (
    <section className="overflow-hidden bg-ink py-5" aria-label="What HRDC covers">
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max shrink-0 animate-marquee items-center gap-8 pr-8">
          {row.map((w, i) => (
            <span key={`${w}-${i}`} className="flex items-center gap-8">
              <span className="font-display text-2xl font-medium tracking-tight text-cream sm:text-3xl">{w}</span>
              <Spark className="size-4 shrink-0 text-red-bright" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
