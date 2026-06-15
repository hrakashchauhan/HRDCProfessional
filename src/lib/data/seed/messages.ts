import type { Conversation } from "../types";

/** Mock DM threads for the demo member (u_member / priya-nair). "me" denotes
 *  the current user; other ids are user handles. */
export const conversations: Conversation[] = [
  {
    id: "c1",
    withHandle: "ananya-iyer",
    lastAgo: "8m",
    unread: 2,
    messages: [
      { id: "m1", from: "ananya-iyer", body: "Hi Priya! Loved your take on candidate experience in the feed.", ago: "1h" },
      { id: "m2", from: "me", body: "Thank you! Means a lot coming from you 🙏", ago: "55m" },
      { id: "m3", from: "ananya-iyer", body: "Would you be open to co-hosting a session on it next month?", ago: "9m" },
      { id: "m4", from: "ananya-iyer", body: "No pressure — happy to do the prep heavy-lifting.", ago: "8m" },
    ],
  },
  {
    id: "c2",
    withHandle: "karthik-reddy",
    lastAgo: "3h",
    unread: 0,
    messages: [
      { id: "m5", from: "karthik-reddy", body: "Are you going to the Bengaluru meetup?", ago: "4h" },
      { id: "m6", from: "me", body: "Planning to! You?", ago: "3h" },
      { id: "m7", from: "karthik-reddy", body: "Yep, let's grab coffee before.", ago: "3h" },
    ],
  },
  {
    id: "c3",
    withHandle: "sara-pinto",
    lastAgo: "1d",
    unread: 0,
    messages: [
      { id: "m8", from: "sara-pinto", body: "Sharing that employer-brand audit template we discussed.", ago: "1d" },
      { id: "m9", from: "me", body: "Perfect, exactly what I needed. Thanks Sara!", ago: "1d" },
    ],
  },
  {
    id: "c4",
    withHandle: "meera-joshi",
    lastAgo: "3d",
    unread: 0,
    messages: [
      { id: "m10", from: "meera-joshi", body: "Quick q on the new wage code mapping — free this week?", ago: "3d" },
      { id: "m11", from: "me", body: "Thursday afternoon works for me.", ago: "3d" },
    ],
  },
];
