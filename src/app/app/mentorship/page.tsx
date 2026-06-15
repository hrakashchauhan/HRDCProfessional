import type { Metadata } from "next";
import { MentorshipClient, type SessionView } from "@/components/app/mentorship-client";
import { getMentors, getMentorshipSessions, getUserByHandle } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth/session";
import { formatArticleDate } from "@/lib/format";

export const metadata: Metadata = { title: "Mentorship" };

export default async function AppMentorshipPage() {
  const user = (await getCurrentUser())!;
  const mentors = getMentors();

  // Resolve each session's mentor handle to a display name via the user directory,
  // falling back to a humanised handle when there is no matching user record.
  const sessions: SessionView[] = getMentorshipSessions().map((s) => {
    const mentor = getUserByHandle(s.mentorHandle);
    const name =
      mentor?.name ??
      s.mentorHandle
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
    return {
      id: s.id,
      mentorName: name,
      mentorInitials: mentor?.initials ?? name.slice(0, 2).toUpperCase(),
      mentorHandle: s.mentorHandle,
      topic: s.topic,
      date: formatArticleDate(s.date),
      time: s.time,
      status: s.status,
    };
  });

  return (
    <MentorshipClient
      mentors={mentors}
      sessions={sessions}
      isMentor={Boolean(user.isMentor) || user.role === "mentor"}
      currentName={user.name}
    />
  );
}
