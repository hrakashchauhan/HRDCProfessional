import type { Metadata } from "next";
import { FeedClient, type PostView } from "@/components/app/feed-client";
import { getCurrentUser } from "@/lib/auth/session";
import { getPosts, getUserByHandle } from "@/lib/data";
import { can } from "@/lib/auth/roles";

export const metadata: Metadata = { title: "Community Feed" };

export default async function FeedPage() {
  const user = (await getCurrentUser())!;

  const views: PostView[] = getPosts().map((p) => {
    const author = getUserByHandle(p.author);
    return {
      id: p.id,
      authorName: author?.name ?? "HRDC Member",
      authorInitials: author?.initials ?? "HR",
      authorHandle: p.author,
      authorHeadline: author?.headline ?? "",
      ago: p.ago,
      group: p.group ?? "General",
      body: p.body,
      likes: p.likes,
      isVoice: p.isVoice,
      comments: p.comments.map((c) => {
        const ca = getUserByHandle(c.author);
        return { authorName: ca?.name ?? "Member", authorInitials: ca?.initials ?? "HR", body: c.body, ago: c.ago };
      }),
    };
  });

  return (
    <FeedClient
      currentUser={{ name: user.name, initials: user.initials, handle: user.handle, canPost: can(user.role, "post") }}
      posts={views}
    />
  );
}
