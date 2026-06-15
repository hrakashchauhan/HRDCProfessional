"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, MessageSquare, Send, MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AppPageHeader } from "@/components/app/app-page-header";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";

export type MessageView = { id: string; from: string; body: string; ago: string };

export type ConversationView = {
  id: string;
  withHandle: string;
  withName: string;
  withInitials: string;
  withHeadline: string;
  lastAgo: string;
  unread: number;
  preview: string;
  messages: MessageView[];
};

type CurrentUserView = { name: string; initials: string };

// Rotating collage fills keep the multi-color brutalist feel across avatars.
const AVATAR_FILLS = ["bg-yellow text-ink", "bg-teal text-white", "bg-cobalt text-white", "bg-red text-white"];
const fillFor = (handle: string) => {
  let sum = 0;
  for (let i = 0; i < handle.length; i++) sum += handle.charCodeAt(i);
  return AVATAR_FILLS[sum % AVATAR_FILLS.length];
};

export function MessagesClient({
  currentUser,
  conversations: initial,
}: {
  currentUser: CurrentUserView;
  conversations: ConversationView[];
}) {
  const { toast } = useToast();
  const [conversations, setConversations] = useState<ConversationView[]>(initial);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const active = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? null,
    [conversations, activeId],
  );

  function openConversation(id: string) {
    setActiveId(id);
    setDraft("");
    // Selecting a thread clears its unread badge (optimistic, local only).
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }

  function send() {
    const body = draft.trim();
    if (!body || !active) return;
    const message: MessageView = { id: `m-new-${Date.now()}`, from: "me", body, ago: "now" };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? { ...c, messages: [...c.messages, message], lastAgo: "now", preview: `You: ${body}` }
          : c,
      ),
    );
    setDraft("");
    toast(`Message sent to ${active.withName}`, "success");
  }

  return (
    <div>
      <AppPageHeader
        eyebrow="Direct"
        title="Messages"
        description="Keep the conversation going with mentors, peers, and connections across the network."
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        {/* Conversation list — hidden on mobile while a thread is open. */}
        <section
          aria-label="Conversations"
          className={cn(
            "flex flex-col border-[3px] border-ink bg-card shadow-[5px_5px_0_#0a0a0a]",
            active && "hidden lg:flex",
          )}
        >
          <div className="flex items-center justify-between border-b-[3px] border-ink bg-cream px-4 py-3">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">Inbox</h2>
            <span className="inline-flex items-center gap-1 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
              <MessagesSquare className="size-3" />
              {conversations.length}
            </span>
          </div>

          <ul className="flex flex-col">
            {conversations.map((c) => {
              const isActive = c.id === activeId;
              return (
                <li key={c.id} className="border-b-[3px] border-ink last:border-b-0">
                  <button
                    type="button"
                    onClick={() => openConversation(c.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors",
                      isActive ? "bg-yellow" : "bg-card hover:bg-cream",
                    )}
                  >
                    <Avatar className="size-11 shrink-0 border-[3px] border-ink">
                      <AvatarFallback className={cn("rounded-none text-xs font-bold", fillFor(c.withHandle))}>
                        {c.withInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-sm font-black tracking-tight text-foreground">{c.withName}</p>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          {c.lastAgo}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2">
                        <p
                          className={cn(
                            "truncate text-[13px]",
                            c.unread > 0 ? "font-bold text-foreground" : "font-medium text-muted-foreground",
                          )}
                        >
                          {c.preview}
                        </p>
                        {c.unread > 0 && (
                          <span
                            aria-label={`${c.unread} unread`}
                            className="ml-auto grid size-5 shrink-0 place-items-center border-2 border-ink bg-red font-mono text-[10px] font-bold text-white"
                          >
                            {c.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Thread pane */}
        <section
          aria-label="Conversation thread"
          className={cn("min-w-0", active ? "block" : "hidden lg:block")}
        >
          {active ? (
            <Thread
              key={active.id}
              conversation={active}
              currentInitials={currentUser.initials}
              draft={draft}
              onDraftChange={setDraft}
              onSend={send}
              onBack={() => setActiveId(null)}
            />
          ) : (
            <div className="flex h-full min-h-[420px] items-center border-[3px] border-dashed border-ink bg-paper p-6">
              <div className="w-full">
                <EmptyState
                  icon={MessageSquare}
                  title="No conversation selected"
                  description="Pick a thread from your inbox to read and reply."
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Thread({
  conversation: c,
  currentInitials,
  draft,
  onDraftChange,
  onSend,
  onBack,
}: {
  conversation: ConversationView;
  currentInitials: string;
  draft: string;
  onDraftChange: (v: string) => void;
  onSend: () => void;
  onBack: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex h-full min-h-[420px] flex-col border-[3px] border-ink bg-card shadow-[5px_5px_0_#0a0a0a]">
      {/* Thread header */}
      <header className="flex items-center gap-3 border-b-[3px] border-ink bg-cream px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to inbox"
          className="grid size-9 shrink-0 place-items-center border-[3px] border-ink bg-paper text-ink shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none lg:hidden"
        >
          <ArrowLeft className="size-4" />
        </button>
        <Avatar className="size-10 shrink-0 border-[3px] border-ink">
          <AvatarFallback className={cn("rounded-none text-xs font-bold", fillFor(c.withHandle))}>
            {c.withInitials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-black tracking-tight text-foreground">{c.withName}</p>
          {c.withHeadline && (
            <p className="truncate font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              {c.withHeadline}
            </p>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-paper px-4 py-5">
        {c.messages.map((m) => {
          const mine = m.from === "me";
          return (
            <div key={m.id} className={cn("flex flex-col", mine ? "items-end" : "items-start")}>
              <div
                className={cn(
                  "max-w-[78%] border-[3px] border-ink px-3.5 py-2 shadow-[3px_3px_0_#0a0a0a]",
                  mine ? "bg-red text-white" : "bg-card text-foreground",
                )}
              >
                <p className="whitespace-pre-wrap text-[14px] font-medium leading-relaxed">{m.body}</p>
              </div>
              <span className="mt-1 px-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                {mine ? "You" : c.withName.split(" ")[0]} · {m.ago}
              </span>
            </div>
          );
        })}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSend();
          inputRef.current?.focus();
        }}
        className="flex items-center gap-2 border-t-[3px] border-ink bg-cream px-3 py-3"
      >
        <Avatar className="size-9 shrink-0 border-[3px] border-ink">
          <AvatarFallback className="rounded-none bg-yellow text-[10px] font-bold text-ink">
            {currentInitials}
          </AvatarFallback>
        </Avatar>
        <label htmlFor="message-input" className="sr-only">
          Message {c.withName}
        </label>
        <input
          id="message-input"
          ref={inputRef}
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          placeholder={`Message ${c.withName.split(" ")[0]}…`}
          className="h-10 min-w-0 flex-1 border-[3px] border-ink bg-paper px-3 text-sm font-medium text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button
          type="submit"
          size="icon"
          variant="accent"
          className="size-10 shrink-0"
          aria-label="Send message"
          disabled={!draft.trim()}
        >
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );
}
