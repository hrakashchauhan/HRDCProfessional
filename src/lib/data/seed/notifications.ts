import type { AppNotification } from "../types";

/** Mock notifications for the signed-in member. In B2-real these are rows in a
 *  `notifications` table fanned out by triggers / realtime. */
export const notifications: AppNotification[] = [
  { id: "n1", kind: "like", actor: "ananya-iyer", text: "liked your post on candidate experience", href: "/app/feed", ago: "12m", read: false },
  { id: "n2", kind: "comment", actor: "karthik-reddy", text: "commented: “This is gold, saving it.”", href: "/app/feed", ago: "40m", read: false },
  { id: "n3", kind: "job", text: "3 new verified roles match your Recruitment profile", href: "/app/jobs", ago: "2h", read: false },
  { id: "n4", kind: "event", text: "“Building an HR Analytics Function” starts in 2 days", href: "/app/events", ago: "5h", read: true },
  { id: "n5", kind: "mentor", actor: "ananya-iyer", text: "accepted your mentorship request", href: "/app/mentorship", ago: "1d", read: true },
  { id: "n6", kind: "follow", actor: "sara-pinto", text: "started following you", href: "/app/profile/sara-pinto", ago: "1d", read: true },
  { id: "n7", kind: "system", text: "Your profile is 80% complete — add 2 skills to reach 100%", href: "/app/onboarding", ago: "2d", read: true },
];
