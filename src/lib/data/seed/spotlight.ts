import type { SpotlightMember, MentorshipSession } from "../types";

/** Featured members — the Recognition pillar made visible. Handles map to users. */
export const spotlightMembers: SpotlightMember[] = [
  { handle: "ananya-iyer", reason: "Mentor of the Month", highlight: "Mentored 14 HRs into HRBP roles this quarter and led two community sessions on strategic influence." },
  { handle: "sara-pinto", reason: "Top Voice", highlight: "Her piece on humane rejections became the most-shared Voice of HR article of the month." },
  { handle: "karthik-reddy", reason: "Community Builder", highlight: "Hosted the first HRDC Delhi meetup — 40 HRs, zero agenda, three hours of real talk." },
  { handle: "meera-joshi", reason: "Knowledge Champion", highlight: "Answered 60+ payroll & compliance questions in the groups, helping HRs navigate the new wage codes." },
];

/** Mock mentorship sessions for the demo member. */
export const mentorshipSessions: MentorshipSession[] = [
  { id: "ms1", mentorHandle: "ananya-iyer", topic: "Moving from TA to HRBP", date: "2026-06-22", time: "6:00 PM", status: "Scheduled" },
  { id: "ms2", mentorHandle: "sara-pinto", topic: "Building an employer brand from scratch", date: "2026-06-10", time: "5:30 PM", status: "Completed" },
  { id: "ms3", mentorHandle: "karthik-reddy", topic: "Stakeholder influence in fintech", date: "2026-06-28", time: "7:00 PM", status: "Requested" },
];
