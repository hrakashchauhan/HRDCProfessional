"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Users, MessageSquare, Check, Plus, PenSquare, Megaphone, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";

export type GroupView = {
  id: string;
  name: string;
  domain: string;
  description: string;
  members: number;
  posts: number;
  joined: boolean;
};

export type GroupPostView = {
  id: string;
  authorName: string;
  authorInitials: string;
  authorHandle: string;
  authorHeadline: string;
  ago: string;
  body: string;
};

export type GroupComposerUser = { name: string; initials: string; handle: string; canPost: boolean };

// Rotating collage fills keep the multi-color brutalist feel across group tiles.
const DOMAIN_FILL: Record<string, string> = {
  Recruitment: "bg-yellow",
  Payroll: "bg-teal text-white",
  "L&D": "bg-cobalt text-white",
  Compliance: "bg-red text-white",
  HRBP: "bg-yellow",
  Operations: "bg-teal text-white",
  Generalist: "bg-cobalt text-white",
};

function fillFor(domain: string, index = 0): string {
  return DOMAIN_FILL[domain] ?? ["bg-yellow", "bg-teal text-white", "bg-cobalt text-white", "bg-cream"][index % 4];
}

function compact(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return `${n}`;
}

/* -------------------------------------------------------------------------- */
/* Groups directory — join/leave toggle per card                              */
/* -------------------------------------------------------------------------- */

export function GroupsDirectory({ groups: initial }: { groups: GroupView[] }) {
  const { toast } = useToast();
  const [groups, setGroups] = useState<GroupView[]>(initial);

  function toggleJoin(id: string) {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const joined = !g.joined;
        toast(joined ? `Joined ${g.name}` : `Left ${g.name}`, joined ? "success" : "info");
        return { ...g, joined, members: g.members + (joined ? 1 : -1) };
      }),
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <AppPageHeader
        eyebrow="Community"
        title="Groups"
        description="Find your people by HR domain — join a space to follow its conversations and post to the right room."
      />

      {groups.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No groups yet"
          description="Groups will appear here as the community spins up new domain spaces."
        />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2">
          {groups.map((g, i) => (
            <li key={g.id}>
              <GroupCard group={g} index={i} onToggleJoin={() => toggleJoin(g.id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GroupCard({
  group: g,
  index,
  onToggleJoin,
}: {
  group: GroupView;
  index: number;
  onToggleJoin: () => void;
}) {
  return (
    <article className="flex h-full flex-col border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a]">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/app/groups/${g.id}`}
          className="group/title min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            className={cn(
              "inline-block border-[3px] border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink",
              fillFor(g.domain, index),
            )}
          >
            {g.domain}
          </span>
          <h2 className="mt-3 text-xl font-black uppercase tracking-[-0.025em] text-foreground group-hover/title:underline">
            {g.name}
          </h2>
        </Link>
      </div>

      <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-muted-foreground">{g.description}</p>

      <dl className="mt-4 flex flex-wrap gap-2">
        <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
          <Users className="size-3.5" aria-hidden />
          <dt className="sr-only">Members</dt>
          <dd>{compact(g.members)} members</dd>
        </div>
        <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
          <MessageSquare className="size-3.5" aria-hidden />
          <dt className="sr-only">Posts</dt>
          <dd>{compact(g.posts)} posts</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center gap-2">
        <JoinButton joined={g.joined} onClick={onToggleJoin} label={g.name} />
        <Button asChild variant="outline" size="sm">
          <Link href={`/app/groups/${g.id}`}>View</Link>
        </Button>
      </div>
    </article>
  );
}

function JoinButton({ joined, onClick, label }: { joined: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={joined}
      aria-label={joined ? `Leave ${label}` : `Join ${label}`}
      className={cn(
        "inline-flex items-center gap-1.5 border-[3px] border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
        joined
          ? "bg-teal text-white shadow-[3px_3px_0_#0a0a0a]"
          : "bg-yellow text-ink shadow-[3px_3px_0_#0a0a0a]",
      )}
    >
      {joined ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
      {joined ? "Joined" : "Join"}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Group detail — join header + composer stub + filtered mini-feed            */
/* -------------------------------------------------------------------------- */

export function GroupDetail({
  group,
  currentUser,
  posts: initialPosts,
  fillIndex = 0,
}: {
  group: GroupView;
  currentUser: GroupComposerUser;
  posts: GroupPostView[];
  fillIndex?: number;
}) {
  const { toast } = useToast();
  const [joined, setJoined] = useState(group.joined);
  const [members, setMembers] = useState(group.members);
  const [posts, setPosts] = useState<GroupPostView[]>(initialPosts);
  const [draft, setDraft] = useState("");

  const headerFill = useMemo(() => fillFor(group.domain, fillIndex), [group.domain, fillIndex]);

  function toggleJoin() {
    setJoined((prev) => {
      const next = !prev;
      setMembers((m) => m + (next ? 1 : -1));
      toast(next ? `Joined ${group.name}` : `Left ${group.name}`, next ? "success" : "info");
      return next;
    });
  }

  function publish() {
    const body = draft.trim();
    if (!body) return;
    setPosts((prev) => [
      {
        id: `new-${prev.length}-${body.length}`,
        authorName: currentUser.name,
        authorInitials: currentUser.initials,
        authorHandle: currentUser.handle,
        authorHeadline: "You",
        ago: "now",
        body,
      },
      ...prev,
    ]);
    setDraft("");
    toast(`Posted to ${group.name}`, "success");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/app/groups"
        className="mb-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-3.5" /> All groups
      </Link>

      {/* Group header */}
      <section
        aria-label={`${group.name} overview`}
        className="border-[3px] border-ink bg-card shadow-[5px_5px_0_#0a0a0a]"
      >
        <div className="border-b-[3px] border-ink bg-ink px-5 py-5 sm:px-7">
          <span
            className={cn(
              "inline-block border-[3px] border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink",
              headerFill,
            )}
          >
            {group.domain}
          </span>
          <h1 className="mt-3 text-2xl font-black uppercase tracking-[-0.025em] text-paper sm:text-3xl">
            {group.name}
          </h1>
          <p className="mt-2 max-w-xl text-sm font-medium text-paper/85 sm:text-base">{group.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 px-5 py-4 sm:px-7">
          <dl className="flex flex-wrap gap-2">
            <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
              <Users className="size-3.5" aria-hidden />
              <dt className="sr-only">Members</dt>
              <dd>{compact(members)} members</dd>
            </div>
            <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
              <MessageSquare className="size-3.5" aria-hidden />
              <dt className="sr-only">Posts</dt>
              <dd>{compact(group.posts)} posts</dd>
            </div>
          </dl>
          <div className="ml-auto">
            <JoinButton joined={joined} onClick={toggleJoin} label={group.name} />
          </div>
        </div>
      </section>

      {/* Composer stub — members only */}
      {currentUser.canPost ? (
        <section
          aria-label={`Post to ${group.name}`}
          className="mt-6 border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a] sm:p-5"
        >
          <div className="flex gap-3">
            <Avatar className="size-11 border-[3px] border-ink">
              <AvatarFallback className="rounded-none bg-yellow text-xs font-bold text-ink">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <label htmlFor="group-composer" className="sr-only">
                Share something with {group.name}
              </label>
              <Textarea
                id="group-composer"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={joined ? `Share something with ${group.name}…` : `Join to post — or share a draft here…`}
                className="min-h-20 resize-none rounded-none border-[3px] border-ink bg-paper px-3 py-2.5 text-[15px] font-medium shadow-none focus-visible:border-ink focus-visible:ring-0"
              />
              <div className="mt-3 flex items-center justify-end">
                <Button variant="accent" size="sm" onClick={publish} disabled={!draft.trim()}>
                  <PenSquare className="size-4" /> Post
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <p className="mt-6 border-[3px] border-ink bg-yellow px-4 py-3 text-sm font-bold text-ink shadow-[5px_5px_0_#0a0a0a]">
          Companies don&apos;t post to community groups. Switch to an HR Professional role to join the conversation.
        </p>
      )}

      {/* Filtered mini-feed */}
      <h2 className="mt-7 border-b-[3px] border-ink pb-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
        Latest in {group.name}
      </h2>

      {posts.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            icon={Megaphone}
            title="No posts yet"
            description="This group is quiet for now. Be the first to start the thread."
          />
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-5">
          {posts.map((p) => (
            <article key={p.id} className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a]">
              <div className="flex items-center gap-3">
                <Avatar className="size-11 border-[3px] border-ink">
                  <AvatarFallback className="rounded-none bg-yellow text-xs font-bold text-ink">
                    {p.authorInitials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/app/profile/${p.authorHandle}`}
                    className="block truncate text-sm font-black tracking-tight text-foreground hover:underline"
                  >
                    {p.authorName}
                  </Link>
                  <p className="truncate font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                    {p.authorHeadline ? `${p.authorHeadline} · ` : ""}
                    {p.ago}
                  </p>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-[15px] font-medium leading-relaxed text-foreground">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
