import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Sparkles, Trophy } from "lucide-react";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getSpotlightMembers, getUserByHandle } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Member Spotlight" };

// Humanise a handle when no user record backs it (mirrors the mentorship page).
function nameFromHandle(handle: string) {
  return handle
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

// Rotating collage fills + tilts so each celebratory card reads as its own sticker.
const CARD_STYLES = [
  { fill: "bg-yellow", chip: "bg-red text-white", tilt: "-2deg", avatar: "bg-red text-white" },
  { fill: "bg-teal text-white", chip: "bg-yellow text-ink", tilt: "1.5deg", avatar: "bg-ink text-paper" },
  { fill: "bg-cobalt text-white", chip: "bg-yellow text-ink", tilt: "-1.5deg", avatar: "bg-yellow text-ink" },
  { fill: "bg-cream", chip: "bg-teal text-white", tilt: "2deg", avatar: "bg-cobalt text-white" },
  { fill: "bg-red text-white", chip: "bg-yellow text-ink", tilt: "-1deg", avatar: "bg-yellow text-ink" },
] as const;

export default async function SpotlightPage() {
  const members = getSpotlightMembers().map((m) => {
    const user = getUserByHandle(m.handle);
    const name = user?.name ?? nameFromHandle(m.handle);
    return {
      handle: m.handle,
      reason: m.reason,
      highlight: m.highlight,
      name,
      initials: user?.initials ?? name.slice(0, 2).toUpperCase(),
      headline: user?.headline,
      location: user?.location,
      isVerified: Boolean(user?.isVerified),
    };
  });

  return (
    <div className="mx-auto max-w-5xl">
      <AppPageHeader
        eyebrow="Recognition"
        title="Member Spotlight"
        description="The people moving the network forward — celebrated loud, like they deserve."
      />

      {members.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No one in the spotlight yet"
          description="Featured members land here every month. Keep showing up — it might be you next."
        />
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2">
          {members.map((m, i) => {
            const s = CARD_STYLES[i % CARD_STYLES.length];
            const onDark = s.fill.includes("text-white");
            return (
              <li key={m.handle}>
                <Link
                  href={`/app/profile/${m.handle}`}
                  className={cn(
                    "group relative block h-full border-[3px] border-ink p-5 shadow-[6px_6px_0_#0a0a0a] transition-all hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-6",
                    s.fill,
                  )}
                >
                  {/* Rotated reason sticker */}
                  <span
                    style={{ transform: `rotate(${s.tilt})` }}
                    className={cn(
                      "inline-flex items-center gap-1.5 border-[3px] border-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-[3px_3px_0_#0a0a0a]",
                      s.chip,
                    )}
                  >
                    <Trophy className="size-3.5" aria-hidden />
                    {m.reason}
                  </span>

                  <div className="mt-5 flex items-center gap-3">
                    <Avatar className="size-14 border-[3px] border-ink shadow-[3px_3px_0_#0a0a0a]">
                      <AvatarFallback className={cn("rounded-none text-base font-black", s.avatar)}>
                        {m.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xl font-black tracking-[-0.025em]">
                        <span className="truncate">{m.name}</span>
                        {m.isVerified && (
                          <BadgeCheck className="size-5 shrink-0" aria-label="Verified member" />
                        )}
                      </p>
                      {(m.headline || m.location) && (
                        <p
                          className={cn(
                            "mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.08em]",
                            onDark ? "text-white/80" : "text-muted-foreground",
                          )}
                        >
                          {[m.headline, m.location].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </div>
                  </div>

                  <p
                    className={cn(
                      "mt-4 border-t-[3px] border-ink pt-4 text-[15px] font-semibold leading-relaxed",
                      onDark ? "text-white" : "text-ink",
                    )}
                  >
                    {m.highlight}
                  </p>

                  <span
                    className={cn(
                      "mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] underline-offset-4 group-hover:underline",
                      onDark ? "text-white" : "text-ink",
                    )}
                  >
                    View profile
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
