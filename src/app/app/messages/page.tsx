import type { Metadata } from "next";
import { MessagesClient, type ConversationView } from "./messages-client";
import { getCurrentUser } from "@/lib/auth/session";
import { getConversations, getUserByHandle } from "@/lib/data";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  const user = (await getCurrentUser())!;

  const conversations: ConversationView[] = getConversations().map((c) => {
    const other = getUserByHandle(c.withHandle);
    const last = c.messages[c.messages.length - 1];
    return {
      id: c.id,
      withHandle: c.withHandle,
      withName: other?.name ?? "HRDC Member",
      withInitials: other?.initials ?? "HR",
      withHeadline: other?.headline ?? "",
      lastAgo: c.lastAgo,
      unread: c.unread,
      preview: last ? `${last.from === "me" ? "You: " : ""}${last.body}` : "",
      messages: c.messages.map((m) => ({ id: m.id, from: m.from, body: m.body, ago: m.ago })),
    };
  });

  return (
    <MessagesClient
      currentUser={{ name: user.name, initials: user.initials }}
      conversations={conversations}
    />
  );
}
