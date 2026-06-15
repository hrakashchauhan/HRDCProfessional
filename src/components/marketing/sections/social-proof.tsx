const words = [
  "Recruitment",
  "Payroll",
  "Learning & Development",
  "Compliance",
  "HRBP",
  "Operations",
  "Mentorship",
  "TA Strategy",
];

export function SocialProof() {
  const row = [...words, ...words];
  return (
    <section
      className="overflow-hidden border-b-[3px] border-t-[3px] border-ink bg-yellow py-4"
      aria-label="What HRDC covers"
    >
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max shrink-0 animate-marquee items-center gap-0 pr-0">
          {row.map((w, i) => (
            <span
              key={`${w}-${i}`}
              className="flex items-center"
            >
              <span className="whitespace-nowrap px-6 text-lg font-black uppercase tracking-tight text-ink sm:text-xl">
                {w}
              </span>
              <span className="text-ink font-black text-xl">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
