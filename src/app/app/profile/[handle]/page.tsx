import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, BadgeCheck, GraduationCap, Briefcase, ThumbsUp, Trophy } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ProfileActions } from "@/components/app/profile-client";
import { getCurrentUser } from "@/lib/auth/session";
import { getUserByHandle, getPosts } from "@/lib/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const u = getUserByHandle(handle);
  return { title: u ? `${u.name} — ${u.headline}` : "Profile" };
}

// Deterministic mock endorsement counts keyed off skill name length so the
// numbers stay stable between renders without any persistence layer.
function endorsementCount(skill: string): number {
  return 3 + ((skill.length * 7) % 20);
}

// Rotating collage fills give the skill/domain chips the multi-color feel.
const CHIP_FILLS = ["bg-yellow", "bg-teal text-white", "bg-cobalt text-white", "bg-red text-white", "bg-cream"];

export default async function ProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const profile = getUserByHandle(handle);
  if (!profile) notFound();

  const viewer = (await getCurrentUser())!;
  const isOwn = viewer.handle === profile.handle;
  const userPosts = getPosts().filter((p) => p.author === profile.handle);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <section
        aria-label="Profile header"
        className="border-[3px] border-ink bg-card shadow-[5px_5px_0_#0a0a0a]"
      >
        <div className="border-b-[3px] border-ink bg-ink px-5 py-5 sm:px-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="size-20 shrink-0 rounded-none border-[3px] border-paper">
                <AvatarFallback className="rounded-none bg-yellow text-xl font-black text-ink">
                  {profile.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  <h1 className="text-2xl font-black uppercase tracking-[-0.025em] text-paper sm:text-3xl">
                    {profile.name}
                  </h1>
                  {profile.isVerified && (
                    <span
                      className="inline-flex items-center gap-1 border-2 border-paper bg-cobalt px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white"
                      aria-label="Verified member"
                    >
                      <BadgeCheck className="size-3.5" /> Verified
                    </span>
                  )}
                  {profile.isMentor && (
                    <span className="inline-flex items-center gap-1 border-2 border-paper bg-red px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      <GraduationCap className="size-3.5" /> Mentor
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-bold text-paper/90 sm:text-base">{profile.headline}</p>
                <p className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-paper/70">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" /> {profile.location}
                  </span>
                  {profile.company && <span>· {profile.company}</span>}
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <ProfileActions isOwn={isOwn} name={profile.name} />
            </div>
          </div>
        </div>

        {/* Completeness — own profile only */}
        {isOwn && (
          <div className="border-b-[3px] border-ink bg-cream px-5 py-4 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                Profile completeness
              </p>
              <p className="font-mono text-sm font-black text-ink">{profile.completeness}%</p>
            </div>
            <div
              className="mt-2 h-4 w-full border-[3px] border-ink bg-paper"
              role="progressbar"
              aria-valuenow={profile.completeness}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Profile completeness"
            >
              <div className="h-full bg-teal" style={{ width: `${profile.completeness}%` }} />
            </div>
          </div>
        )}

        {/* Domains */}
        <div className="px-5 py-4 sm:px-7">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Domains
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {profile.domains.map((d, i) => (
              <span
                key={d}
                className={`inline-block border-[3px] border-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink ${
                  CHIP_FILLS[i % CHIP_FILLS.length]
                }`}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* About */}
          <section className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] sm:p-6">
            <h2 className="text-lg font-black uppercase tracking-[-0.025em] text-foreground">About</h2>
            <p className="mt-3 text-[15px] font-medium leading-relaxed text-foreground/90">{profile.about}</p>
          </section>

          {/* Experience */}
          <section className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] sm:p-6">
            <h2 className="text-lg font-black uppercase tracking-[-0.025em] text-foreground">Experience</h2>
            <div className="mt-4 flex gap-3">
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center border-[3px] border-ink bg-yellow text-ink"
              >
                <Briefcase className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-bold text-foreground">{profile.headline}</p>
                <p className="text-sm font-medium text-muted-foreground">{profile.company ?? "—"}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  {profile.experience} · in HR
                </p>
              </div>
            </div>
          </section>

          {/* Posts */}
          <section className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] sm:p-6">
            <h2 className="text-lg font-black uppercase tracking-[-0.025em] text-foreground">Posts</h2>
            {userPosts.length ? (
              <div className="mt-4 flex flex-col gap-3">
                {userPosts.map((p) => (
                  <article key={p.id} className="border-[3px] border-ink bg-paper p-4 shadow-[3px_3px_0_#0a0a0a]">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 border-2 border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                        {p.isVoice ? "Voice of HR" : p.group ?? "General"}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                        {p.ago}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap text-[15px] font-medium leading-relaxed text-foreground/90">
                      {p.body}
                    </p>
                    <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                      {p.likes} likes · {p.comments.length} comments
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm font-medium text-muted-foreground">No posts yet.</p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          {/* Skills + endorsements */}
          <section className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a]">
            <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.04em] text-foreground">
              <ThumbsUp className="size-4 text-red" aria-hidden /> Skills &amp; endorsements
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {profile.skills.map((s) => (
                <li
                  key={s}
                  className="flex items-center justify-between gap-2 border-[3px] border-ink bg-paper px-3 py-1.5"
                >
                  <span className="min-w-0 truncate text-sm font-bold text-foreground">{s}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 border-2 border-ink bg-teal px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    <ThumbsUp className="size-3" aria-hidden />
                    <span aria-label={`${endorsementCount(s)} endorsements`}>{endorsementCount(s)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Badges / achievements */}
          <section className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a]">
            <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.04em] text-foreground">
              <Trophy className="size-4 text-cobalt" aria-hidden /> Achievements
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.badges.map((b, i) => (
                <span
                  key={b}
                  className={`inline-block border-[3px] border-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink ${
                    CHIP_FILLS[(i + 1) % CHIP_FILLS.length]
                  }`}
                >
                  {b}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
