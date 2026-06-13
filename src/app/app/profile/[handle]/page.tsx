import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, BadgeCheck, GraduationCap, Pencil, UserPlus, MessageCircle, Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getCurrentUser } from "@/lib/auth/session";
import { getUserByHandle, getPosts } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const u = getUserByHandle(handle);
  return { title: u ? `${u.name} — ${u.headline}` : "Profile" };
}

export default async function ProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const profile = getUserByHandle(handle);
  if (!profile) notFound();
  const viewer = await getCurrentUser();
  const isOwn = viewer?.handle === profile.handle;
  const userPosts = getPosts().filter((p) => p.author === profile.handle);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <Card className="gap-0 overflow-hidden p-0">
        <div className="relative h-28 bg-ink">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,var(--red),transparent_60%)] opacity-70" />
          <div aria-hidden className="absolute inset-0 bg-hatch opacity-20" />
        </div>
        <div className="px-6 pb-6">
          <div className="-mt-10 flex items-end justify-between">
            <Avatar className="size-20 border-4 border-card">
              <AvatarFallback className="text-xl">{profile.initials}</AvatarFallback>
            </Avatar>
            <div className="flex gap-2">
              {isOwn ? (
                <Button asChild variant="outline" size="sm">
                  <Link href="/app/coming-soon">
                    <Pencil className="size-4" /> Edit profile
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/app/coming-soon">
                      <MessageCircle className="size-4" /> Message
                    </Link>
                  </Button>
                  <Button asChild variant="accent" size="sm">
                    <Link href="/app/coming-soon">
                      <UserPlus className="size-4" /> Connect
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">{profile.name}</h1>
              {profile.isVerified && <BadgeCheck className="size-5 text-red" aria-label="Verified" />}
              {profile.isMentor && (
                <Badge variant="coral">
                  <GraduationCap /> Mentor
                </Badge>
              )}
            </div>
            <p className="mt-1 text-muted-foreground">{profile.headline}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" /> {profile.location}
              {profile.company && <span>· {profile.company}</span>}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.domains.map((d) => (
                <Badge key={d} variant="default">
                  {d}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card className="gap-0 p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">About</h2>
            <p className="mt-3 leading-relaxed text-foreground/85">{profile.about}</p>
          </Card>

          <Card className="gap-0 p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">Experience</h2>
            <div className="mt-4 flex gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-red">
                <Briefcase className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-foreground">{profile.headline}</p>
                <p className="text-sm text-muted-foreground">{profile.company ?? "—"}</p>
                <p className="text-xs text-muted-foreground">{profile.experience} experience</p>
              </div>
            </div>
          </Card>

          <Card className="gap-0 p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">Posts</h2>
            {userPosts.length ? (
              <div className="mt-4 flex flex-col divide-y divide-border">
                {userPosts.map((p) => (
                  <div key={p.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-sm leading-relaxed text-foreground/85">{p.body}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {p.likes} likes · {p.comments.length} comments · {p.ago}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">No posts yet.</p>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <Card className="gap-0 p-6">
            <h2 className="text-sm font-semibold text-foreground">Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.map((s) => (
                <Badge key={s} variant="teal">
                  {s}
                </Badge>
              ))}
            </div>
          </Card>
          <Card className="gap-0 p-6">
            <h2 className="text-sm font-semibold text-foreground">Achievements</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.badges.map((b) => (
                <Badge key={b} variant="default">
                  {b}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
