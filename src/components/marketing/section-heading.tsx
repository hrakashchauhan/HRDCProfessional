import { cn } from "@/lib/utils";
import { Spark } from "@/components/brand/spark";
import { Reveal } from "@/components/ui/reveal";

/** Editorial section header: red spark eyebrow + serif title + optional lede. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">
          <Spark className="size-3.5 text-accent" />
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-2xl text-balance font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className={cn("max-w-xl text-pretty text-base leading-relaxed text-muted-foreground", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
