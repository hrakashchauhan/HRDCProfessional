"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus, UserCheck, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

/**
 * Header actions for a member profile. On your own profile this renders an
 * "Edit profile" link; on someone else's it renders a stateful Follow toggle
 * plus a Message link. Optimistic client-only state — no persistence.
 */
export function ProfileActions({
  isOwn,
  name,
}: {
  isOwn: boolean;
  name: string;
}) {
  const { toast } = useToast();
  const [following, setFollowing] = useState(false);

  if (isOwn) {
    return (
      <Button asChild variant="secondary" size="sm">
        <Link href="/app/onboarding">Edit profile</Link>
      </Button>
    );
  }

  const firstName = name.split(" ")[0];

  function toggleFollow() {
    setFollowing((prev) => {
      const next = !prev;
      toast(next ? `Following ${firstName}` : `Unfollowed ${firstName}`, next ? "success" : "info");
      return next;
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={toggleFollow}
        aria-pressed={following}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 border-[3px] border-ink px-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
          following
            ? "bg-ink text-paper shadow-none"
            : "bg-red text-white shadow-[3px_3px_0_#0a0a0a]",
        )}
      >
        {following ? <UserCheck className="size-3.5" /> : <UserPlus className="size-3.5" />}
        {following ? "Following" : "Follow"}
      </button>
      <Button asChild variant="outline" size="sm">
        <Link href="/app/messages" aria-label={`Message ${name}`}>
          <MessageCircle className="size-4" /> Message
        </Link>
      </Button>
    </div>
  );
}
