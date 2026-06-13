"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, Share2, Send, PenSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";

export type CommentView = { authorName: string; authorInitials: string; body: string; ago: string };
export type PostView = {
  id: string;
  authorName: string;
  authorInitials: string;
  authorHandle: string;
  authorHeadline: string;
  ago: string;
  group: string;
  body: string;
  likes: number;
  comments: CommentView[];
  isVoice?: boolean;
  liked?: boolean;
};

export type CurrentUserView = { name: string; initials: string; handle: string; canPost: boolean };

const groups = ["All", "General", "Recruitment", "Payroll", "L&D", "Compliance", "HRBP", "Operations"];

export function FeedClient({ currentUser, posts: initial }: { currentUser: CurrentUserView; posts: PostView[] }) {
  const [posts, setPosts] = useState<PostView[]>(initial);
  const [draft, setDraft] = useState("");
  const [group, setGroup] = useState("All");
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});

  const visible = useMemo(() => (group === "All" ? posts : posts.filter((p) => p.group === group)), [posts, group]);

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
        group: "General",
        body,
        likes: 0,
        comments: [],
        liked: false,
      },
      ...prev,
    ]);
    setDraft("");
  }

  function toggleLike(id: string) {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p)),
    );
  }

  function addComment(id: string, body: string) {
    if (!body.trim()) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, comments: [...p.comments, { authorName: currentUser.name, authorInitials: currentUser.initials, body, ago: "now" }] }
          : p,
      ),
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">Community Feed</h1>

      {/* Composer */}
      {currentUser.canPost ? (
        <Card className="mt-5 gap-0 p-4">
          <div className="flex gap-3">
            <Avatar className="size-9">
              <AvatarFallback className="text-xs">{currentUser.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Share something with the community…"
                className="min-h-16 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
              />
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Posting to General</span>
                <Button size="sm" variant="accent" onClick={publish} disabled={!draft.trim()}>
                  <PenSquare className="size-4" /> Post
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="mt-5 gap-0 p-4 text-sm text-muted-foreground">
          Companies don&apos;t post to the member feed. Switch to an HR Professional role to try posting.
        </Card>
      )}

      {/* Group filter */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => setGroup(g)}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              group === g ? "bg-ink text-ivory" : "border border-ink/15 text-muted-foreground hover:bg-ink/[0.05]",
            )}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="mt-5 flex flex-col gap-4">
        {visible.map((p) => (
          <Card key={p.id} className="gap-0 p-5">
            <div className="flex items-center gap-3">
              <Avatar className="size-10">
                <AvatarFallback className="text-xs">{p.authorInitials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <Link href={`/app/profile/${p.authorHandle}`} className="truncate text-sm font-semibold text-foreground hover:underline">
                  {p.authorName}
                </Link>
                <p className="truncate text-xs text-muted-foreground">
                  {p.authorHeadline} · {p.ago}
                </p>
              </div>
              <Badge variant={p.isVoice ? "coral" : "outline"}>{p.isVoice ? "Voice of HR" : p.group}</Badge>
            </div>

            <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">{p.body}</p>

            <div className="mt-4 flex items-center gap-1 border-t border-border pt-3 text-sm">
              <button
                onClick={() => toggleLike(p.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium transition-colors hover:bg-muted",
                  p.liked ? "text-red" : "text-muted-foreground",
                )}
              >
                <Heart className={cn("size-4", p.liked && "fill-current")} /> {p.likes}
              </button>
              <button
                onClick={() => setOpenComments((s) => ({ ...s, [p.id]: !s[p.id] }))}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-muted-foreground transition-colors hover:bg-muted"
              >
                <MessageCircle className="size-4" /> {p.comments.length}
              </button>
              <button className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-muted-foreground transition-colors hover:bg-muted">
                <Share2 className="size-4" /> Share
              </button>
            </div>

            {openComments[p.id] && (
              <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3">
                {p.comments.map((c, i) => (
                  <div key={i} className="flex gap-2.5">
                    <Avatar className="size-7">
                      <AvatarFallback className="text-[10px]">{c.authorInitials}</AvatarFallback>
                    </Avatar>
                    <div className="rounded-xl bg-muted px-3 py-2">
                      <p className="text-xs font-semibold text-foreground">{c.authorName}</p>
                      <p className="text-sm text-foreground/85">{c.body}</p>
                    </div>
                  </div>
                ))}
                <CommentBox onSubmit={(v) => addComment(p.id, v)} initials={currentUser.initials} />
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function CommentBox({ onSubmit, initials }: { onSubmit: (v: string) => void; initials: string }) {
  const [value, setValue] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
        setValue("");
      }}
      className="flex items-center gap-2"
    >
      <Avatar className="size-7">
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a comment…"
        className="h-9 flex-1 rounded-full border border-input bg-card px-3.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button type="submit" size="icon" variant="accent" className="size-9" aria-label="Send comment" disabled={!value.trim()}>
        <Send className="size-4" />
      </Button>
    </form>
  );
}
