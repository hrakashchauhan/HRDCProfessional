import Link from "next/link";
import { cn } from "@/lib/utils";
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
      className={cn(
        "inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {/* Brutalist mark: ink box with yellow star stamp */}
      <span className="relative grid size-9 place-items-center border-2 border-ink bg-ink text-yellow shadow-[3px_3px_0_#e40303]">
        <span className="text-base font-black leading-none text-yellow">★</span>
      </span>
      {showWordmark && (
        <span className="text-lg font-black tracking-tight text-foreground">
          HRDC<span className="text-red">*</span>
        </span>
      )}
    </Link>
  );
}
