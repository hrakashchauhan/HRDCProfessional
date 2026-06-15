import { cn } from "@/lib/utils";

/** Centered max-width content container with responsive gutters. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)} {...props} />;
}

/** Vertical rhythm wrapper for page sections. */
export function Section({
  className,
  children,
  id,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", className)} {...props}>
      {children}
    </section>
  );
}

/** Small uppercase eyebrow label with the brand spark. */
export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground shadow-[3px_3px_0_#0a0a0a]",
        className,
      )}
    >
      {children}
    </span>
  );
}
