import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GroupDetail, type GroupPostView, type GroupView } from "@/components/app/groups-client";
import { getCurrentUser } from "@/lib/auth/session";
import { getGroupById, getGroups, getPosts, getUserByHandle } from "@/lib/data";
import { can } from "@/lib/auth/roles";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const group = getGroupById(id);
  return { title: group ? group.name : "Group" };
}

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const group = getGroupById(id);
  if (!group) notFound();

  const user = (await getCurrentUser())!;

  // Stable collage fill: index of this group in the directory keeps the header
  // tile colour consistent with its card on the listing page.
  const fillIndex = getGroups().findIndex((g) => g.id === group.id);

  const view: GroupView = {
    id: group.id,
    name: group.name,
    domain: group.domain,
    description: group.description,
    members: group.members,
    posts: group.posts,
    joined: user.domains.includes(group.domain as (typeof user.domains)[number]),
  };

  // Mini-feed: posts whose group matches this group's domain (excludes Voice of HR essays).
  const posts: GroupPostView[] = getPosts()
    .filter((p) => p.group === group.domain && !p.isVoice)
    .map((p) => {
      const author = getUserByHandle(p.author);
      return {
        id: p.id,
        authorName: author?.name ?? "HRDC Member",
        authorInitials: author?.initials ?? "HR",
        authorHandle: p.author,
        authorHeadline: author?.headline ?? "",
        ago: p.ago,
        body: p.body,
      };
    });

  return (
    <GroupDetail
      group={view}
      currentUser={{ name: user.name, initials: user.initials, handle: user.handle, canPost: can(user.role, "post") }}
      posts={posts}
      fillIndex={fillIndex}
    />
  );
}
