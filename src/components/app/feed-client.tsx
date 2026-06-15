"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, Share2, Send, PenSquare, Megaphone, Lock, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import { HR_DOMAINS } from "@/lib/data";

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

const ALL = "All";
const VOICE = "Voice of HR";
const POST_GROUPS = ["General", ...HR_DOMAINS] as const;
const FILTERS = [ALL, VOICE, "General", ...HR_DOMAINS] as const;

// Rotating collage fills keep the multi-color brutalist feel across the feed.
const GROUP_FILL: Record<string, string> = {
  General: "bg-cream",
  Recruitment: "bg-yellow",
  Payroll: "bg-teal text-white",
  "L&D": "bg-cobalt text-white",
  Compliance: "bg-red text-white",
  HRBP: "bg-yellow",
  Operations: "bg-teal text-white",
  Generalist: "bg-cobalt text-white",
};

export function FeedClient({ currentUser, posts: initial }: { currentUser: CurrentUserView; posts: PostView[] }) {
  const { toast } = useToast();
  const [posts, setPosts] = useState<PostView[]>(initial);
  const [draft, setDraft] = useState("");
  const [postGroup, setPostGroup] = useState<string>("General");
  const [isVoice, setIsVoice] = useState(false);
  const [filter, setFilter] = useState<string>(ALL);
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});

  const visible = useMemo(() => {
    if (filter === ALL) return posts;
    if (filter === VOICE) return posts.filter((p) => p.isVoice);
    return posts.filter((p) => p.group === filter && !p.isVoice);
  }, [posts, filter]);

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
        group: postGroup,
        body,
        likes: 0,
        comments: [],
        isVoice,
        liked: false,
      },
      ...prev,
    ]);
    setDraft("");
    toast(isVoice ? "Voice of HR published" : `Posted to ${postGroup}`, "success");
    setIsVoice(false);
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
          ? {
              ...p,
              comments: [
                ...p.comments,
                { authorName: currentUser.name, authorInitials: currentUser.initials, body, ago: "now" },
              ],
            }
          : p,
      ),
    );
    toast("Comment added", "success");
  }

  function share() {
    toast("Link copied to clipboard", "info");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <AppPageHeader
        eyebrow="Community"
        title="The Feed"
        description="Swap notes, ask the hive mind, and read long-form Voice of HR essays from the network."
      />

      {/* Composer */}
      {currentUser.canPost ? (
        <section
          aria-label="Create a post"
          className="border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a] sm:p-5"
        >
          <div className="flex gap-3">
            <Avatar className="size-11 border-[3px] border-ink">
              <AvatarFallback className="rounded-none bg-yellow text-xs font-bold text-ink">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <label htmlFor="composer" className="sr-only">
                Share something with the community
              </label>
              <Textarea
                id="composer"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={isVoice ? "Write your Voice of HR essay…" : "Share something with the community…"}
                className={cn(
                  "min-h-20 resize-none rounded-none border-[3px] border-ink bg-paper px-3 py-2.5 text-[15px] font-medium shadow-none focus-visible:border-ink focus-visible:ring-0",
                  isVoice && "min-h-32",
                )}
              />

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="composer-group" className="sr-only">
                    Choose a group
                  </label>
                  <select
                    id="composer-group"
                    value={postGroup}
                    onChange={(e) => setPostGroup(e.target.value)}
                    disabled={isVoice}
                    className="h-9 rounded-none border-[3px] border-ink bg-cream px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-[3px_3px_0_#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                  >
                    {POST_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setIsVoice((v) => !v)}
                  aria-pressed={isVoice}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 border-[3px] border-ink px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
                    isVoice ? "bg-red text-white" : "bg-paper text-ink",
                  )}
                >
                  <Mic className="size-3.5" /> Voice of HR
                </button>

                <Button
                  variant="accent"
                  size="sm"
                  onClick={publish}
                  disabled={!draft.trim()}
                  className="ml-auto"
                >
                  <PenSquare className="size-4" /> {isVoice ? "Publish" : "Post"}
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section
          aria-label="Posting unavailable"
          className="flex items-start gap-3 border-[3px] border-ink bg-yellow p-4 shadow-[5px_5px_0_#0a0a0a]"
        >
          <span className="grid size-10 shrink-0 place-items-center border-[3px] border-ink bg-paper text-ink">
            <Lock className="size-5" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">Read-only</p>
            <p className="mt-1 text-sm font-bold text-ink">
              Companies don&apos;t post to the member feed. Switch to an HR Professional role to join the conversation.
            </p>
          </div>
        </section>
      )}

      {/* Group filter chips */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter posts by group">
        {FILTERS.map((g) => {
          const active = filter === g;
          const isVoiceChip = g === VOICE;
          return (
            <button
              key={g}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(g)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 border-[3px] border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all",
                active
                  ? "bg-ink text-paper shadow-none"
                  : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
                !active && isVoiceChip && "bg-red text-white",
              )}
            >
              {isVoiceChip && <Mic className="size-3" />}
              {g}
            </button>
          );
        })}
      </div>

      {/* Posts */}
      {visible.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Megaphone}
            title="Nothing here yet"
            description="No posts in this group. Be the first to start the thread."
          />
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-5">
          {visible.map((p) => (
            <PostCard
              key={p.id}
              post={p}
              open={!!openComments[p.id]}
              currentInitials={currentUser.initials}
              onToggleLike={() => toggleLike(p.id)}
              onToggleComments={() => setOpenComments((s) => ({ ...s, [p.id]: !s[p.id] }))}
              onAddComment={(v) => addComment(p.id, v)}
              onShare={share}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PostCard({
  post: p,
  open,
  currentInitials,
  onToggleLike,
  onToggleComments,
  onAddComment,
  onShare,
}: {
  post: PostView;
  open: boolean;
  currentInitials: string;
  onToggleLike: () => void;
  onToggleComments: () => void;
  onAddComment: (v: string) => void;
  onShare: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = p.isVoice && p.body.length > 280;
  const shown = isLong && !expanded ? `${p.body.slice(0, 280).trimEnd()}…` : p.body;
  const chipFill = p.isVoice ? "bg-red text-white" : GROUP_FILL[p.group] ?? "bg-cream";

  return (
    <article
      className={cn(
        "border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a]",
        p.isVoice && "bg-cream",
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar className="size-11 border-[3px] border-ink">
          <AvatarFallback className="rounded-none bg-yellow text-xs font-bold text-ink">{p.authorInitials}</AvatarFallback>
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
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 border-[3px] border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em]",
            chipFill,
          )}
        >
          {p.isVoice && <Mic className="size-3" />}
          {p.isVoice ? "Voice of HR" : p.group}
        </span>
      </div>

      <p
        className={cn(
          "mt-4 whitespace-pre-wrap text-[15px] font-medium leading-relaxed text-foreground",
          p.isVoice && "text-base leading-7",
        )}
      >
        {shown}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-red underline-offset-4 hover:underline"
        >
          {expanded ? "Show less" : "Read full essay"}
        </button>
      )}

      <div className="mt-4 flex items-center gap-2 border-t-[3px] border-ink pt-3">
        <button
          onClick={onToggleLike}
          aria-pressed={p.liked}
          aria-label={p.liked ? "Unlike" : "Like"}
          className={cn(
            "inline-flex items-center gap-1.5 border-[3px] border-ink px-2.5 py-1 font-mono text-xs font-bold transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
            p.liked ? "bg-red text-white shadow-none" : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a]",
          )}
        >
          <Heart className={cn("size-4", p.liked && "fill-current")} /> {p.likes}
        </button>
        <button
          onClick={onToggleComments}
          aria-expanded={open}
          className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-paper px-2.5 py-1 font-mono text-xs font-bold text-ink shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
        >
          <MessageCircle className="size-4" /> {p.comments.length}
        </button>
        <button
          onClick={onShare}
          className="ml-auto inline-flex items-center gap-1.5 border-[3px] border-ink bg-paper px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
        >
          <Share2 className="size-4" /> Share
        </button>
      </div>

      {open && (
        <div className="mt-4 flex flex-col gap-3 border-t-[3px] border-ink pt-4">
          {p.comments.map((c, i) => (
            <div key={i} className="flex gap-2.5">
              <Avatar className="size-8 border-[3px] border-ink">
                <AvatarFallback className="rounded-none bg-teal text-[10px] font-bold text-white">
                  {c.authorInitials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 border-[3px] border-ink bg-paper px-3 py-2 shadow-[3px_3px_0_#0a0a0a]">
                <p className="text-xs font-black tracking-tight text-foreground">
                  {c.authorName}
                  <span className="ml-1.5 font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-muted-foreground">
                    {c.ago}
                  </span>
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground/90">{c.body}</p>
              </div>
            </div>
          ))}
          <CommentBox onSubmit={onAddComment} initials={currentInitials} />
        </div>
      )}
    </article>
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
      <Avatar className="size-8 border-[3px] border-ink">
        <AvatarFallback className="rounded-none bg-yellow text-[10px] font-bold text-ink">{initials}</AvatarFallback>
      </Avatar>
      <label htmlFor="comment-input" className="sr-only">
        Add a comment
      </label>
      <input
        id="comment-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a comment…"
        className="h-10 flex-1 border-[3px] border-ink bg-paper px-3 text-sm font-medium text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button type="submit" size="icon" variant="accent" className="size-10" aria-label="Send comment" disabled={!value.trim()}>
        <Send className="size-4" />
      </Button>
    </form>
  );
}
