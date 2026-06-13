import Link from "next/link";
import { cn } from "@/lib/utils";
import { Spark } from "./spark";
import { siteConfig } from "@/config/site";

export function Logo({
  className,
  href = "/",
  showWordmark = true,
}: {
  className?: string;
  href?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home`}
      className={cn("inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      <span className="relative grid size-9 place-items-center rounded-md bg-primary text-primary-foreground shadow-soft">
        <Spark className="size-5 text-cream" />
      </span>
      {showWordmark && (
        <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
          HRDC<span className="text-red-deep">.</span>
          <span className="font-medium text-muted-foreground"> Professional</span>
        </span>
      )}
    </Link>
  );
}
