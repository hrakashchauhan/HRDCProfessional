import type { Metadata } from "next";
import { NotificationsClient, type NotificationView } from "@/components/app/notifications-client";
import { getNotifications, getUserByHandle } from "@/lib/data";

export const metadata: Metadata = { title: "Notifications" };

// Humanise a handle when no user record backs it (mirrors the mentorship page).
function nameFromHandle(handle: string) {
  return handle
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default async function NotificationsPage() {
  // Newest first: unread before read, then keep the seed order within each group.
  const notifications: NotificationView[] = [...getNotifications()]
    .sort((a, b) => Number(a.read) - Number(b.read))
    .map((n) => ({
      id: n.id,
      kind: n.kind,
      actorName: n.actor ? getUserByHandle(n.actor)?.name ?? nameFromHandle(n.actor) : undefined,
      text: n.text,
      href: n.href,
      ago: n.ago,
      read: n.read,
    }));

  return <NotificationsClient notifications={notifications} />;
}
