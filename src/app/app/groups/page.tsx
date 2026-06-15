import type { Metadata } from "next";
import { GroupsDirectory, type GroupView } from "@/components/app/groups-client";
import { getCurrentUser } from "@/lib/auth/session";
import { getGroups } from "@/lib/data";

export const metadata: Metadata = { title: "Groups" };

export default async function GroupsPage() {
  const user = (await getCurrentUser())!;

  // Mock "joined" state: the viewer is pre-joined to groups matching their own
  // HR domains, giving the join toggles a believable starting point.
  const groups: GroupView[] = getGroups().map((g) => ({
    id: g.id,
    name: g.name,
    domain: g.domain,
    description: g.description,
    members: g.members,
    posts: g.posts,
    joined: user.domains.includes(g.domain as (typeof user.domains)[number]),
  }));

  return <GroupsDirectory groups={groups} />;
}
