"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AtSign,
  Bell,
  Briefcase,
  CalendarDays,
  CheckCheck,
  Heart,
  MessageCircle,
  Sparkles,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import type { NotificationKind } from "@/lib/data/types";

export type NotificationView = {
  id: string;
  kind: NotificationKind;
  actorName?: string;
  text: string;
  href: string;
  ago: string;
  read: boolean;
};

// Icon + collage fill per notification kind keeps the multi-color brutalist feel.
const KIND_META: Record<NotificationKind, { icon: LucideIcon; fill: string }> = {
  like: { icon: Heart, fill: "bg-red text-white" },
  comment: { icon: MessageCircle, fill: "bg-cobalt text-white" },
  mention: { icon: AtSign, fill: "bg-teal text-white" },
  job: { icon: Briefcase, fill: "bg-yellow text-ink" },
  event: { icon: CalendarDays, fill: "bg-teal text-white" },
  mentor: { icon: Users, fill: "bg-cobalt text-white" },
  follow: { icon: UserPlus, fill: "bg-red text-white" },
  system: { icon: Sparkles, fill: "bg-yellow text-ink" },
};

export function NotificationsClient({ notifications: initial }: { notifications: NotificationView[] }) {
  const { toast } = useToast();
  const [items, setItems] = useState<NotificationView[]>(initial);

  const unreadCount = useMemo(() => items.filter((n) => !n.read).length, [items]);

  function markAllRead() {
    if (unreadCount === 0) return;
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    toast("All notifications marked as read", "success");
  }

  function markRead(id: string) {
    setItems((prev) => {
      const target = prev.find((n) => n.id === id);
      if (!target || target.read) return prev;
      return prev.map((n) => (n.id === id ? { ...n, read: true } : n));
    });
  }

  return (
    <div className="mx-auto max-w-2xl">
      <AppPageHeader
        eyebrow="Activity"
        title="Notifications"
        description="Likes, mentions, mentorship and matches — everything the network sent your way."
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck className="size-4" /> Mark all read
          </Button>
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="No notifications right now. We'll let you know when the network reacts."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((n) => {
            const meta = KIND_META[n.kind];
            const Icon = meta.icon;
            return (
              <li key={n.id}>
                <Link
                  href={n.href}
                  onClick={() => markRead(n.id)}
                  className={cn(
                    "group relative flex items-start gap-3 border-[3px] border-ink p-4 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    n.read ? "bg-card" : "bg-yellow",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center border-[3px] border-ink",
                      meta.fill,
                    )}
                    aria-hidden
                  >
                    <Icon className="size-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-ink">
                      {n.actorName && <span className="font-black">{n.actorName} </span>}
                      {n.text}
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      {n.ago} ago
                    </p>
                  </div>

                  {!n.read && (
                    <span
                      className="mt-1 size-3 shrink-0 border-2 border-ink bg-red"
                      aria-label="Unread"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
