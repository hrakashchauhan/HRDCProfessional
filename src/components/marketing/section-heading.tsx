import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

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
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-block border-[3px] border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-2xl text-balance text-[2rem] font-black leading-[1.0] tracking-[-0.025em] text-foreground sm:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-xl text-pretty text-base leading-relaxed text-muted-foreground font-medium",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
